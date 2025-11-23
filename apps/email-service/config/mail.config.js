"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = () => ({
    mail: {
        host: process.env.MAIL_HOST || 'smtp.example.com',
        port: parseInt(process.env.MAIL_PORT || '587', 10),
        user: process.env.MAIL_USER || '',
        pass: process.env.MAIL_PASS || '',
        from: process.env.MAIL_FROM || 'noreply@example.com',
    },
    port: parseInt(process.env.PORT || '3002', 10),
});
//# sourceMappingURL=mail.config.js.map