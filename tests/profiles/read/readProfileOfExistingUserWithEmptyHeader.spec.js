import { test } from '../../_fixtures/fixtures';

test(`Read profile after user created`, async ({
  registeredUser,
  profilesApi,
}) => {
  const response = await profilesApi.getProfile(registeredUser.username, {
    Authorization: '',
  });

  await profilesApi.assertSuccessResponseCode(response);
  await profilesApi.assertFollowingHasValueFalse(response);
});
