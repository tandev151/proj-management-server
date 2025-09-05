import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432, // Port mặc định của PostgreSQL
      username: 'admin',
      password: 'admin',
      database: 'project_management_db',
      autoLoadEntities: true,
      synchronize: true, // Chỉ dùng trong development
    }),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
