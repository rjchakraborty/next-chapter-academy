#include <stdio.h>
#include <string.h>

#include "starter.c"

static int g_passed = 0;
static int g_failed = 0;

static void report(const char *name, bool ok) {
    if (ok) {
        printf("PASS: %s\n", name);
        g_passed += 1;
    } else {
        printf("FAIL: %s\n", name);
        g_failed += 1;
    }
}

static void test_crc16_known_vector(void) {
    const uint8_t req[] = { 0x01u, 0x03u, 0x00u, 0x00u, 0x00u, 0x02u };
    uint16_t crc = modbus_crc16(req, sizeof(req));
    bool ok = (crc == 0x0BC4u) &&
              (modbus_crc16(NULL, 0u) == 0xFFFFu) &&
              (modbus_crc16(NULL, 4u) == 0u);
    report("crc16_known_vector", ok);
}

static void test_encode_decode_roundtrip(void) {
    ModbusFrame tx;
    memset(&tx, 0, sizeof(tx));
    tx.addr = 0x01u;
    tx.func = 0x03u;
    tx.payload[0] = 0x00u;
    tx.payload[1] = 0x00u;
    tx.payload[2] = 0x00u;
    tx.payload[3] = 0x02u;
    tx.payload_len = 4u;

    uint8_t wire[16] = {0};
    size_t n = modbus_encode(&tx, wire, sizeof(wire));

    ModbusFrame rx = {0};
    memset(&rx, 0, sizeof(rx));
    ModbusStatus st = modbus_decode(wire, n, 0x01u, &rx);

    bool ok = (n == 8u) &&
              (wire[6] == 0xC4u) &&
              (wire[7] == 0x0Bu) &&
              (st == MB_OK) &&
              (rx.addr == 0x01u) &&
              (rx.func == 0x03u) &&
              (rx.payload_len == 4u) &&
              (memcmp(rx.payload, tx.payload, 4u) == 0);
    report("encode_decode_roundtrip", ok);
}

static void test_single_bit_flip_rejected_with_crc_error(void) {
    ModbusFrame tx = { 0x05u, 0x06u, { 0x00u, 0x10u, 0x12u, 0x34u }, 4u };
    uint8_t wire[16] = {0};
    size_t n = modbus_encode(&tx, wire, sizeof(wire));
    wire[3] ^= 0x04u;

    ModbusFrame rx = {0};
    ModbusStatus st = modbus_decode(wire, n, 0x05u, &rx);
    /* CRC is checked before the address, so a corrupt frame is never called misaddressed. */
    bool ok = (n == 8u) && (st == MB_ERR_CRC) &&
              (modbus_decode(wire, n, 0x07u, &rx) == MB_ERR_CRC);
    report("single_bit_flip_rejected_with_crc_error", ok);
}

static void test_wrong_address_rejected(void) {
    ModbusFrame tx = { 0x02u, 0x04u, { 0xAAu, 0x55u }, 2u };
    uint8_t wire[16] = {0};
    size_t n = modbus_encode(&tx, wire, sizeof(wire));

    ModbusFrame rx = {0};
    ModbusStatus s_bad = modbus_decode(wire, n, 0x07u, &rx);
    ModbusStatus s_any = modbus_decode(wire, n, 0x00u, &rx);
    bool ok = (n == 6u) && (s_bad == MB_ERR_ADDR) && (s_any == MB_OK);
    report("wrong_address_rejected", ok);
}

static void test_short_frame_and_oversize_buffer_rejected(void) {
    uint8_t short_buf[3] = { 0x01u, 0x03u, 0x00u };
    uint8_t big_buf[MODBUS_MAX_FRAME + 1u];
    memset(big_buf, 0, sizeof(big_buf));

    ModbusFrame rx = {0};
    ModbusStatus s_short = modbus_decode(short_buf, 3u, 0x01u, &rx);
    ModbusStatus s_big = modbus_decode(big_buf, sizeof(big_buf), 0x01u, &rx);

    ModbusFrame too_big;
    memset(&too_big, 0, sizeof(too_big));
    too_big.payload_len = MODBUS_MAX_PAYLOAD + 1u;
    uint8_t out[MODBUS_MAX_FRAME + 4u];

    ModbusFrame valid = { 0x01u, 0x03u, { 0x01u, 0x02u }, 2u };
    bool ok = (s_short == MB_ERR_LEN) &&
              (s_big == MB_ERR_LEN) &&
              (modbus_encode(&too_big, out, sizeof(out)) == 0u) &&
              (modbus_encode(&valid, out, 5u) == 0u);
    report("short_frame_and_oversize_buffer_rejected", ok);
}

static void test_zero_payload_frame_roundtrip(void) {
    ModbusFrame tx;
    memset(&tx, 0, sizeof(tx));
    tx.addr = 0x0Au;
    tx.func = 0x11u;
    tx.payload_len = 0u;

    uint8_t wire[8] = {0};
    size_t n = modbus_encode(&tx, wire, sizeof(wire));
    ModbusFrame rx = {0};
    ModbusStatus st = modbus_decode(wire, n, 0x0Au, &rx);
    bool ok = (n == 4u) && (st == MB_OK) && (rx.payload_len == 0u) &&
              (rx.addr == 0x0Au) && (rx.func == 0x11u);
    report("zero_payload_frame_roundtrip", ok);
}

static void test_comm_loss_timeout_and_bad_frame_does_not_refresh(void) {
    ModbusLinkMon mon = {0};
    modbus_link_init(&mon, 100u, 1000u);

    bool ok = !modbus_link_is_lost(&mon, 1099u) &&
              modbus_link_is_lost(&mon, 1100u);

    modbus_link_record_rx(&mon, MB_OK, 1050u);
    modbus_link_record_rx(&mon, MB_ERR_CRC, 1140u);
    ok = ok && mon.has_rx && (mon.rx_ok == 1u) && (mon.rx_err == 1u) &&
         !modbus_link_is_lost(&mon, 1149u) &&
         modbus_link_is_lost(&mon, 1150u);
    report("comm_loss_timeout_and_bad_frame_does_not_refresh", ok);
}

static void test_comm_loss_tick_wraparound_and_null_safety(void) {
    ModbusLinkMon mon = {0};
    modbus_link_init(&mon, 50u, 0xFFFFFFE0u);
    modbus_link_record_rx(&mon, MB_OK, 0xFFFFFFF0u);

    bool ok = !modbus_link_is_lost(&mon, 0x00000021u) &&
              modbus_link_is_lost(&mon, 0x00000022u) &&
              modbus_link_is_lost(NULL, 0u) &&
              (modbus_decode(NULL, 4u, 1u, NULL) == MB_ERR_NULL) &&
              (modbus_encode(NULL, NULL, 16u) == 0u);

    modbus_link_init(NULL, 50u, 0u);
    modbus_link_record_rx(NULL, MB_OK, 0u);
    report("comm_loss_tick_wraparound_and_null_safety", ok);
}

int main(void) {
    test_crc16_known_vector();
    test_encode_decode_roundtrip();
    test_single_bit_flip_rejected_with_crc_error();
    test_wrong_address_rejected();
    test_short_frame_and_oversize_buffer_rejected();
    test_zero_payload_frame_roundtrip();
    test_comm_loss_timeout_and_bad_frame_does_not_refresh();
    test_comm_loss_tick_wraparound_and_null_safety();
    printf("RESULT: passed=%d failed=%d\n", g_passed, g_failed);
    return (g_failed == 0) ? 0 : 1;
}
