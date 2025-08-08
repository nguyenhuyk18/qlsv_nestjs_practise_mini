import { MigrationInterface, QueryRunner } from "typeorm";

export class UpdatePostTable1754585900290 implements MigrationInterface {
    name = 'UpdatePostTable1754585900290'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE \`subject_students_student\` (\`subjectId\` int NOT NULL, \`studentId\` int NOT NULL, INDEX \`IDX_88a19df8df6bb839d2c9f4e291\` (\`subjectId\`), INDEX \`IDX_e814a4fd0f3e4a6fef9939328d\` (\`studentId\`), PRIMARY KEY (\`subjectId\`, \`studentId\`)) ENGINE=InnoDB`);
        await queryRunner.query(`ALTER TABLE \`subject_students_student\` ADD CONSTRAINT \`FK_88a19df8df6bb839d2c9f4e291a\` FOREIGN KEY (\`subjectId\`) REFERENCES \`subject\`(\`id\`) ON DELETE CASCADE ON UPDATE CASCADE`);
        await queryRunner.query(`ALTER TABLE \`subject_students_student\` ADD CONSTRAINT \`FK_e814a4fd0f3e4a6fef9939328db\` FOREIGN KEY (\`studentId\`) REFERENCES \`student\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`subject_students_student\` DROP FOREIGN KEY \`FK_e814a4fd0f3e4a6fef9939328db\``);
        await queryRunner.query(`ALTER TABLE \`subject_students_student\` DROP FOREIGN KEY \`FK_88a19df8df6bb839d2c9f4e291a\``);
        await queryRunner.query(`DROP INDEX \`IDX_e814a4fd0f3e4a6fef9939328d\` ON \`subject_students_student\``);
        await queryRunner.query(`DROP INDEX \`IDX_88a19df8df6bb839d2c9f4e291\` ON \`subject_students_student\``);
        await queryRunner.query(`DROP TABLE \`subject_students_student\``);
    }

}
