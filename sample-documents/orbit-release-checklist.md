# Orbit Customer Portal — Release Checklist

Demo checklist for the first release, due December 20, 2026.

## Prerequisites
- Finalize the customer database schema.
- Obtain sandbox API credentials.
- Finish the customer request API.
- Review dashboard empty states, status badges, and mobile navigation.

## Acceptance testing — target December 16, 2026
- Verify signup confirmation, sign-in, and account recovery.
- Submit, list, and update customer requests.
- Validate private document uploads and authorized downloads.
- Confirm request update notifications open the correct work.
- Verify workspace isolation and rejection of unauthorized access.
- Check the end-to-end journey on desktop and mobile.

## Staging deployment — target December 18, 2026
Acceptance testing must finish before staging deployment. Resolve release-blocking failures before publishing to staging.

- Configure staging environment values and exact auth callbacks.
- Apply required database migrations.
- Start required background workers.
- Run post-deployment smoke tests.
- Record the release review before the December 20 delivery deadline.

