import { MigrationInterface, QueryRunner } from "typeorm";

export class UpdatePostTable1754586810106 implements MigrationInterface {
    name = 'UpdatePostTable1754586810106'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE \`register\` (\`id\` int NOT NULL AUTO_INCREMENT, \`score\` int NOT NULL, \`studentId\` int NULL, \`subjectId\` int NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`ALTER TABLE \`register\` ADD CONSTRAINT \`FK_5cf6c57571ca715ff001a0866ba\` FOREIGN KEY (\`studentId\`) REFERENCES \`student\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`register\` ADD CONSTRAINT \`FK_621591729ca1bfeb2dc0cce5ddd\` FOREIGN KEY (\`subjectId\`) REFERENCES \`subject\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`register\` DROP FOREIGN KEY \`FK_621591729ca1bfeb2dc0cce5ddd\``);
        await queryRunner.query(`ALTER TABLE \`register\` DROP FOREIGN KEY \`FK_5cf6c57571ca715ff001a0866ba\``);
        await queryRunner.query(`DROP TABLE \`register\``);
    }

}
