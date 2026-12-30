import { test } from '../../_fixtures/fixtures';

test(`Update not existing user`, async ({ newUserData, usersApi }) => {
  const notExistingUserToken = 'notExistingUserToken';
  newUserData['bio'] = 'Updated bio for the user.';
  console.log('newUserData', newUserData);

  const response = await usersApi.updateUser(newUserData, {
    authorization: notExistingUserToken,
  });

  await usersApi.assertUnauthorizedResponseCode(response);
});
