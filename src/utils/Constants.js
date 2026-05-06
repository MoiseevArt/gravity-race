export const CONSTANTS = {
    LANE_WIDTH: 4,
    ROAD_LENGTH: 50,
    ROAD_WIDTH: 12, // 3 lanes * 4
    PLAYER_SPEED: 35,
    LANE_SWITCH_SPEED: 10,
    GRAVITY_SWITCH_DURATION: 0.5,
    OBSTACLE_SPAWN_INTERVAL: 0.5, // Even more frequent obstacles
    MAX_ROAD_SEGMENTS: 10,
    GRAVITY_DIRECTIONS: {
        FLOOR: 'floor',
        CEILING: 'ceiling',
        LEFT: 'left',
        RIGHT: 'right'
    },
    NEON_COLORS: [
        0x00d4ff, // Soft Cyan
        0x9d4edd, // Soft Purple
        0xff5d8f, // Soft Pink
        0x70e000, // Soft Lime
        0xffa200, // Soft Orange
        0x00b4d8, // Deep Sky Blue
        0x5a189a, // Deep Violet
        0xfb5607, // Sunset Orange
        0xff006e, // Rose
        0x8338ec, // Blue Violet
        0x3a86ff, // Azure
        0xffffff  // White
    ],
    UNDERGLOW: {
        PLANE_OPACITY: 0.4,
        EMISSIVE_INTENSITY: 1,
        LIGHT_INTENSITY: 2,
        LIGHT_DISTANCE: 5,
        LIGHT_DECAY: 2.0
    }
};
