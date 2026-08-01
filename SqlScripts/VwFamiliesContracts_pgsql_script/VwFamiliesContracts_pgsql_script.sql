drop view if exists "VwFamiliesContracts" restrict;
create or replace view"VwFamiliesContracts" as
select 
	gen_random_uuid() as "Id",
	"Contract"."Id" as "ContractId",
	"Contact"."Id" as "ContactId",
	"FamilyMember"."Id" as "FamilyMemberId",
	"FamilyMember"."FamilyId" as "FamilyId"
from "Contract" left outer join "Contact"
on "Contract"."ContactId" = "Contact"."Id" right outer join "FamilyMember"
on "FamilyMember"."ContactId" = "Contact"."Id"