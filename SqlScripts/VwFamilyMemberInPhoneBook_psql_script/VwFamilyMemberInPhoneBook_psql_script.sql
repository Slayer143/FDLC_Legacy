drop view if exists "VwFamilyMemberInPhoneBook" restrict;
create or replace view "VwFamilyMemberInPhoneBook" as
select
	gen_random_uuid() as "Id",
	"Family"."Id" as "FamilyId",
	"FamilyMember"."Id" as "FamilyMemberId",
	"Contact"."Id" as "ContactId",
	"Recipient"."Id" as "RecipientId",
	"RecipientList"."Id" as "RecipientListId"
from "Family" right join "FamilyMember"
on "Family"."Id" = "FamilyMember"."FamilyId"
right join "Contact"
on "FamilyMember"."ContactId" = "Contact"."Id"
right join "Recipient"
on "Contact"."Id" = "Recipient"."ContactId"
right join "RecipientList"
on "Recipient"."RecipientListId" = "RecipientList"."Id"
where "FamilyId" is not null