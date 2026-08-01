drop view if exists "VwFamilyMemberInSurveyResponse" restrict;
create or replace view "VwFamilyMemberInSurveyResponse" as
select
	gen_random_uuid() as "Id",
	"Family"."Id" as "FamilyId",
	"FamilyMember"."Id" as "FamilyMemberId",
	"Contact"."Id" as "ContactId",
	"Response"."Id" as "ResponseId"
from "Family" right join "FamilyMember"
on "Family"."Id" = "FamilyMember"."FamilyId"
right join "Contact"
on "FamilyMember"."ContactId" = "Contact"."Id"
right join "Response"
on "Contact"."Id" = "Response"."ContactId"
where "FamilyId" is not null