ALTER TABLE "OpportunityCategory" DISABLE TRIGGER ALL;
DELETE FROM "OpportunityCategory"
WHERE 
"Id" = '91c60384-49b9-40c4-8a37-55af064e8159' OR
"Id" = '5e5f83c8-1507-4e05-afe1-83b839c83e3e' OR
"Id" = 'ea81f494-e962-4f32-8a7a-0889a84a4824';
ALTER TABLE "OpportunityCategory" ENABLE TRIGGER ALL;

ALTER TABLE "NoteworthyEventsStatus" DISABLE TRIGGER ALL;
DELETE FROM "NoteworthyEventsStatus" 
WHERE 
"Id" = 'cac28601-7088-4f96-9c0a-7e33b6fbb746' OR
"Id" = '749c0e48-87cd-4115-85e0-0b475bcfcf74';
ALTER TABLE "NoteworthyEventsStatus" ENABLE TRIGGER ALL;

ALTER TABLE "ActivityCategory" DISABLE TRIGGER ALL;
DELETE FROM "ActivityCategory" 
WHERE 
"Id" = '03df85bf-6b19-4dea-8463-d5d49b80bb28' OR 
"Id" = 'a82d1c76-60d1-463c-9f5b-431cd00238a5';
ALTER TABLE "ActivityCategory" ENABLE TRIGGER ALL;

ALTER TABLE "ActivityStatus" DISABLE TRIGGER ALL;
DELETE FROM "ActivityStatus"
WHERE 
"Id" = '74510f0b-f38d-4f00-833b-ee151ff654cd';
ALTER TABLE "ActivityStatus" ENABLE TRIGGER ALL;

DELETE FROM "SysDetail" WHERE "Id" = '66a01497-fa4c-45d0-b486-5eea73acc8dc';
DELETE FROM "SysModuleEdit" WHERE "Id" = '023601cb-0113-4e72-8d2b-79279ec5007a';
DELETE FROM "SysModuleEntity" WHERE "Id" = '0cab8577-be4d-49e9-8bdc-f9204e697dba';
DELETE FROM "SysProfileData" WHERE "Id" = 'aa9db8d7-4262-48dd-9ffb-9a5a5be22132';