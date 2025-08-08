// data-source.ts
import { DataSource } from 'typeorm';
import * as dotenv from 'dotenv';

dotenv.config(); // lấy biến từ .env

export default new DataSource({
    type: 'mysql',
    host: process.env.DB_HOST,
    port: Number(process.env.PORT_DB),
    username: process.env.DB_USERNAME,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    entities: ['src/**/*.entity.ts'], // lấy ra các file entity có trong đồ án
    migrations: ['src/migrations/*.ts'], // nơi lưu các file migrations
    synchronize: false,
});