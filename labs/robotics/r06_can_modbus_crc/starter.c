#ifndef R06_CAN_MODBUS_CRC_H
#define R06_CAN_MODBUS_CRC_H

#include <stdbool.h>
#include <stddef.h>
#include <stdint.h>

#define MODBUS_MAX_PAYLOAD 64u
#define MODBUS_MIN_FRAME   4u
#define MODBUS_MAX_FRAME   (MODBUS_MAX_PAYLOAD + MODBUS_MIN_FRAME)

typedef enum {
    MB_OK = 0,
    MB_ERR_NULL = 1,
    MB_ERR_LEN = 2,
    MB_ERR_CRC = 3,
    MB_ERR_ADDR = 4
} ModbusStatus;

typedef struct {
    uint8_t addr;
    uint8_t func;
    uint8_t payload[MODBUS_MAX_PAYLOAD];
    size_t payload_len;
} ModbusFrame;

typedef struct {
    uint32_t timeout_ms;
    uint32_t last_rx_ms;
    bool has_rx;
    uint32_t rx_ok;
    uint32_t rx_err;
} ModbusLinkMon;

/*
 * Compute standard Modbus-RTU CRC-16 over data[0..len-1].
 * Init value: 0xFFFF, reflected polynomial: 0xA001, LSB-first.
 * If data is NULL: return 0xFFFF when len == 0, else 0.
 */
uint16_t modbus_crc16(const uint8_t *data, size_t len) {
    (void)data;
    (void)len;
    /* TODO: implement bitwise Modbus-RTU CRC-16. */
    return 0u;
}

/*
 * Encode frame into out_buf as:
 *   [addr, func, payload[0..payload_len-1], crc_lo, crc_hi]
 * Return total encoded byte length (payload_len + 4), or 0 on invalid input
 * (NULL pointers, payload_len > MODBUS_MAX_PAYLOAD, or insufficient out_cap).
 */
size_t modbus_encode(
    const ModbusFrame *frame,
    uint8_t *out_buf,
    size_t out_cap
) {
    (void)frame;
    (void)out_buf;
    (void)out_cap;
    /* TODO: pack frame header, payload, and little-endian CRC-16. */
    return 0u;
}

/*
 * Decode and validate a Modbus-RTU frame from buf[0..len-1].
 * Validation order:
 *   1. NULL check -> MB_ERR_NULL
 *   2. Length check [MODBUS_MIN_FRAME, MODBUS_MAX_FRAME] -> MB_ERR_LEN
 *   3. CRC-16 check (little-endian trailing 2 bytes) -> MB_ERR_CRC
 *   4. Address check (accept any when expected_addr == 0) -> MB_ERR_ADDR
 * On success, populate *out_frame and return MB_OK.
 */
ModbusStatus modbus_decode(
    const uint8_t *buf,
    size_t len,
    uint8_t expected_addr,
    ModbusFrame *out_frame
) {
    (void)buf;
    (void)len;
    (void)expected_addr;
    (void)out_frame;
    /* TODO: validate length, CRC, and address before filling out_frame. */
    return MB_ERR_NULL;
}

/*
 * Initialize communication-loss monitor with timeout_ms and baseline now_ms.
 */
void modbus_link_init(
    ModbusLinkMon *mon,
    uint32_t timeout_ms,
    uint32_t now_ms
) {
    (void)mon;
    (void)timeout_ms;
    (void)now_ms;
    /* TODO: initialize link monitor fields. */
}

/*
 * Record a decoded frame outcome.
 * Only MB_OK refreshes last_rx_ms, sets has_rx = true, and increments rx_ok.
 * Any error status increments rx_err without refreshing last_rx_ms.
 */
void modbus_link_record_rx(
    ModbusLinkMon *mon,
    ModbusStatus status,
    uint32_t now_ms
) {
    (void)mon;
    (void)status;
    (void)now_ms;
    /* TODO: track valid vs erroneous receptions. */
}

/*
 * Return true if mon is NULL or wrap-safe elapsed time since last_rx_ms
 * is >= timeout_ms.
 */
bool modbus_link_is_lost(const ModbusLinkMon *mon, uint32_t now_ms) {
    (void)mon;
    (void)now_ms;
    /* TODO: detect comm-loss timeout with wrap-safe subtraction. */
    return true;
}

#endif /* R06_CAN_MODBUS_CRC_H */
