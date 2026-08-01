DROP VIEW IF EXISTS "VwYear" RESTRICT;
CREATE OR REPLACE VIEW "VwYear" AS 
	SELECT gen_random_uuid() 
	AS "Id", 
	"Year" FROM (
		SELECT DISTINCT "Year" AS "Year" FROM "ContractCashFlow"
		WHERE "Year" != '' AND "Year" IS NOT null) 
	AS "Years";