-- Plans: avís només a l'altre compte autoritzat, sense canviar la taula ni els avisos existents.
-- Desplega primer el canvi de pp-plans-edge.patch a la funció pp-push.
begin;
create function public.pp_notify_plan_added() returns trigger
language plpgsql security definer set search_path = pg_catalog as $$
declare a uuid:=auth.uid(); ids uuid[]; dest uuid; c record;
begin
  if a is null then return new; end if;
  select array_agg(distinct u.id) into ids
    from auth.users u join public.pp_allowed p on lower(p.email)=lower(u.email);
  if cardinality(ids) is distinct from 2 or not (a=any(ids)) then return new; end if;
  select id into dest from unnest(ids) as members(id) where id<>a;
  select url,secret into c from public.pp_push_cfg where id=1;
  if c.url is null or nullif(c.secret,'') is null then return new; end if;
  perform net.http_post(url:=c.url,
    headers:=jsonb_build_object('Content-Type','application/json','x-pp-secret',c.secret),
    body:=jsonb_build_object('type','INSERT','table','pp_plans',
      'record',jsonb_build_object('id',new.id,'recipient',dest)));
  return new;
exception when others then
  -- El pla s'ha de poder desar encara que falli el servei d'avisos.
  raise warning 'No s''ha pogut encolar un avís de pla (%)', SQLSTATE;
  return new;
end $$;
revoke all on function public.pp_notify_plan_added() from public, anon, authenticated;
create trigger pp_push_plans after insert on public.pp_plans
for each row execute function public.pp_notify_plan_added();
commit;
