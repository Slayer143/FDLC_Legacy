drop view if exists "VwFamilyMemberInAddressBook" restrict;
create or replace view "VwFamilyMemberInAddressBook" as
select
	gen_random_uuid() as "Id",
	"Family"."Id" as "FamilyId",
	"FamilyMember"."Id" as "FamilyMemberId",
	"Contact"."Id" as "ContactId",
	"AddressBookEmail"."Id" as "AddressBookEmailId",
	"AddressBook"."Id" as "AddressBookId"
from "Family" right join "FamilyMember"
on "Family"."Id" = "FamilyMember"."FamilyId"
right join "Contact"
on "FamilyMember"."ContactId" = "Contact"."Id"
right join "AddressBookEmail"
on "Contact"."Email" = "AddressBookEmail"."Email"
right join "AddressBook"
on "AddressBookEmail"."AddressBookId" = "AddressBook"."Id"
where "FamilyId" is not null