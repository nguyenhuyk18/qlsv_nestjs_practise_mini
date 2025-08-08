import { MigrationInterface, QueryRunner } from "typeorm";

export class UpdatePostTable1754657361171 implements MigrationInterface {
    name = 'UpdatePostTable1754657361171'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`register\` DROP FOREIGN KEY \`FK_5cf6c57571ca715ff001a0866ba\``);
        await queryRunner.query(`ALTER TABLE \`register\` DROP FOREIGN KEY \`FK_621591729ca1bfeb2dc0cce5ddd\``);
        await queryRunner.query(`ALTER TABLE \`register\` CHANGE \`studentId\` \`studentId\` int NULL`);
        await queryRunner.query(`ALTER TABLE \`register\` CHANGE \`subjectId\` \`subjectId\` int NULL`);
        await queryRunner.query(`ALTER TABLE \`subject\` DROP COLUMN \`number_of_credit\``);
        await queryRunner.query(`ALTER TABLE \`subject\` ADD \`number_of_credit\` int NOT NULL`);
        await queryRunner.query(`ALTER TABLE \`register\` ADD CONSTRAINT \`FK_5cf6c57571ca715ff001a0866ba\` FOREIGN KEY (\`studentId\`) REFERENCES \`student\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`register\` ADD CONSTRAINT \`FK_621591729ca1bfeb2dc0cce5ddd\` FOREIGN KEY (\`subjectId\`) REFERENCES \`subject\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`register\` DROP FOREIGN KEY \`FK_621591729ca1bfeb2dc0cce5ddd\``);
        await queryRunner.query(`ALTER TABLE \`register\` DROP FOREIGN KEY \`FK_5cf6c57571ca715ff001a0866ba\``);
        await queryRunner.query(`ALTER TABLE \`subject\` DROP COLUMN \`number_of_credit\``);
        await queryRunner.query(`ALTER TABLE \`subject\` ADD \`number_of_credit\` varchar(255) NOT NULL`);
        await queryRunner.query(`ALTER TABLE \`register\` CHANGE \`subjectId\` \`subjectId\` int NULL DEFAULT 'NULL'`);
        await queryRunner.query(`ALTER TABLE \`register\` CHANGE \`studentId\` \`studentId\` int NULL DEFAULT 'NULL'`);
        await queryRunner.query(`ALTER TABLE \`register\` ADD CONSTRAINT \`FK_621591729ca1bfeb2dc0cce5ddd\` FOREIGN KEY (\`subjectId\`) REFERENCES \`subject\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`register\` ADD CONSTRAINT \`FK_5cf6c57571ca715ff001a0866ba\` FOREIGN KEY (\`studentId\`) REFERENCES \`student\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

}
