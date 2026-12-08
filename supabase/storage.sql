create policy "Portfolio admin manage files"
on storage.objects
for all
to authenticated
using (
    bucket_id = 'portfolio-media'
    and exists (
        select 1
        from public.portfolio_admins
        where user_id = (select auth.uid())
    )
)
with check (
    bucket_id = 'portfolio-media'
    and exists (
        select 1
        from public.portfolio_admins
        where user_id = (select auth.uid())
    )
);