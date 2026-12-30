import { test } from '../../_fixtures/fixtures';

test(`Read profile of not existing user`, async ({ profilesApi }) => {
  const notExistingUser = 'notExistingUser';
  const response = await profilesApi.getProfile(notExistingUser);

  await profilesApi.assertNotFoundCode(response);
  await profilesApi.assertNotFoundMessage(response);
});
