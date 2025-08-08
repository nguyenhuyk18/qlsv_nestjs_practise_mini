import { MigrationInterface, QueryRunner } from "typeorm";

export class UpdatePostTable1754587013926 implements MigrationInterface {
    name = 'UpdatePostTable1754587013926'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`subject\` DROP COLUMN \`c\``);
        await queryRunner.query(`ALTER TABLE \`register\` DROP FOREIGN KEY \`FK_5cf6c57571ca715ff001a0866ba\``);
        await queryRunner.query(`ALTER TABLE \`register\` DROP FOREIGN KEY \`FK_621591729ca1bfeb2dc0cce5ddd\``);
        await queryRunner.query(`ALTER TABLE \`register\` CHANGE \`studentId\` \`studentId\` int NULL`);
        await queryRunner.query(`ALTER TABLE \`register\` CHANGE \`subjectId\` \`subjectId\` int NULL`);
        await queryRunner.query(`ALTER TABLE \`register\` ADD CONSTRAINT \`FK_5cf6c57571ca715ff001a0866ba\` FOREIGN KEY (\`studentId\`) REFERENCES \`student\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`register\` ADD CONSTRAINT \`FK_621591729ca1bfeb2dc0cce5ddd\` FOREIGN KEY (\`subjectId\`) REFERENCES \`subject\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`register\` DROP FOREIGN KEY \`FK_621591729ca1bfeb2dc0cce5ddd\``);
        await queryRunner.query(`ALTER TABLE \`register\` DROP FOREIGN KEY \`FK_5cf6c57571ca715ff001a0866ba\``);
        await queryRunner.query(`ALTER TABLE \`register\` CHANGE \`subjectId\` \`subjectId\` int NULL DEFAULT 'NULL'`);
        await queryRunner.query(`ALTER TABLE \`register\` CHANGE \`studentId\` \`studentId\` int NULL DEFAULT 'NULL'`);
        await queryRunner.query(`ALTER TABLE \`register\` ADD CONSTRAINT \`FK_621591729ca1bfeb2dc0cce5ddd\` FOREIGN KEY (\`subjectId\`) REFERENCES \`subject\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`register\` ADD CONSTRAINT \`FK_5cf6c57571ca715ff001a0866ba\` FOREIGN KEY (\`studentId\`) REFERENCES \`student\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`subject\` ADD \`c\` varchar(255) NOT NULL`);
    }

}
