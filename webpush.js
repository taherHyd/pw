const webpush = require('web-push');

// VAPID keys should only be generated only once.
const vapidKeys = {
  publicKey: 'BKQoguUCWpF_7sTuJUEVn5QgC3qXzfjZNx_MNbPlLpAwEjdxh8XJSYHcJpCJGqkF8Um-dtsl2psrI9d5BjT5KQI',
  privateKey: 'ePZZJ2j3wwTPomC1bBGGikPdN-zgpz_HB8bg9hgZJEg'
}

//console.log(vapidKeys);
// {
//   publicKey: 'BPcEtW42x8Sy_HzfgqbaCQ6B4bQxI-zGGfHPdhhcP4dVGv-xW_dHj9AYSW_-joAZ4TxCKr55wcp_zY_NicZK4_4',
//   privateKey: '6arVJIA292Rq3oWcV8bYdECGbJHmfNAAuo3EzTO8Pco'
// }
//console.log(vapidKeys);


webpush.setVapidDetails(
  'mailto:example@yourdomain.org',
  vapidKeys.publicKey,
  vapidKeys.privateKey
);

// This is the same output of calling JSON.stringify on a PushSubscription
const pushSubscription = {};// {"endpoint":"https://fcm.googleapis.com/wp/cL_jGdn54mY:APA91bFQRDr3NOkW9I3DcGDBqim3dSApOohX4vi8mk1nf8PrHQnY2WRaA1ydDse0m9UAHa7BgYntJh5Hc9Qy94DL1hp2PKLq9XFg0_rMlqqzLdP8y2NVoa-qmvzN-7ye1O8gqVILI0Y0","expirationTime":null,"keys":{"p256dh":"BCEyKTeHLGgicQjxNViKNZrWWK81JZSqOPr72gG2XRco6I6rQDgPypSugmoW7YtiWtv1Khna1CKMVwINFIUHJtg","auth":"wBhbFJisdBoyIzsI0o2tAg"}}

webpush.sendNotification(pushSubscription, 'Your Push Payload Text')
  .then((response) => {
    console.log('Push sent successfully:', response.statusCode || 'OK');
  })
  .catch((err) => {
    console.error('Error sending push:');
    console.error(err);
  });
