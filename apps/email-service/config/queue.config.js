"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = () => ({
    redis: {
        host: process.env.REDIS_HOST || '127.0.0.1',
        port: parseInt(process.env.REDIS_PORT || '6379', 10),
    },
});
//# sourceMappingURL=queue.config.js.map