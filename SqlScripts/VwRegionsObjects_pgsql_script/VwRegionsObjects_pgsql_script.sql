drop view if exists "VwRegionsObjects" restrict;
create or replace view "VwRegionsObjects" as
select 
	gen_random_uuid() as "Id",
	"Region"."Id" as "RegionId",
	"Account"."Id" as "AccountId",
	"Contact"."Id" as "ContactId",
	"InsuredEstate"."Id" as "InsuredEstateId",
	"Client"."Id" as "ClientId"
from "Region" left outer join "Account"
on "Region"."Id" = "Account"."RegionId"
left outer join "Contact"
on "Contact"."Id" = "Contact"."RegionId"
left outer join "InsuredEstate"
on "Region"."ComuneName" = "InsuredEstate"."Seat"
left outer join "Client"
on "Account"."Id" = "Client"."AccountId"