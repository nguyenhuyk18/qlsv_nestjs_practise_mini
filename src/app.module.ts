import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { StudentModule } from './student/student.module';
import { DataSource } from 'typeorm';
import { SubjectModule } from './subject/subject.module';
import { RegisterModule } from './register/register.module';


@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true }),

  TypeOrmModule.forRootAsync({
    imports: [ConfigModule],
    useFactory: (configService: ConfigService) => ({
      type: 'mysql',
      host: configService.get<string>('DB_HOST'),
      port: Number(configService.get<string>('PORT_DB')),
      username: configService.get<string>('DB_USERNAME'),
      password: configService.get<string>('DB_PASSWORD'),
      database: configService.get<string>('DB_NAME'),
      entities: [__dirname + '/**/*.entity.ts'],
      synchronize: false, // phải tắt cái này luôn
      logging: true,
      autoLoadEntities: true, // tiện để auto load các entity đã đăng ký
    }),
    inject: [ConfigService],
  }),

    StudentModule,

    SubjectModule,

    RegisterModule,


  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {
  constructor(private dataSource: DataSource) {

  }
}
