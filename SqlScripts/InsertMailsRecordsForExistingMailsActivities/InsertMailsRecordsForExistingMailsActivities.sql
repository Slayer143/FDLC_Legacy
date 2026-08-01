insert into "Mail" ("EmailLinkId", "EmailTitle")
select "Id", "Title" from "Activity" 
where ("TypeId" = 'e2831dec-cfc0-df11-b00f-001d60e938c6'
or "ActivityCategoryId" = '8038a396-7825-e011-8165-00155d043204')
and (select count(*) from "Mail" where "EmailLinkId" = "Activity"."Id") = 0