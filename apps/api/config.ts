export const Fiber_Email_API = {
  token_API: {
    method: 'post',
    maxBodyLength: Infinity,
    url: 'https://fiber.nuvamapis.com/oauth2/token', //LIVE

    headers: {
      // Authorization: 'Basic NWptbHM0cHExbTRqZXNmYTMybjgxdjBiYzA6ZzFzcGxlbmlwcGExb243bzY0cHYxdXBpamliM2xjbjAwYmowbmwwMzRiNWplMWtxZDV1', //LIVE
      Authorization:
        'Basic NjB0OHRtZ2RsMzhwbzlwbzVua2ZlbWIwZjc6MWF0YXN2dGdzZjBuazRiNmNnYzNydnRqM2cyZjFpNnQxYjRtaTJramdkYmFmN2ZmaGNkNg', //LIVE

      ContentType: 'application/x-www-form-urlencoded',
    },
  },
  send_API: {
    method: 'post',
    maxBodyLength: Infinity,

    url: 'https://fiber.nuvamapis.com/email/send', //LIVE

    headers: {
      xapikey: 'qGpk8bCdak7XeZwwuuif46V9651o3z9K193ayOwk', //LIVE
    },
    from_email: 'monitoring@nuvama.com',
    subject: 'FTP Automation Notification Email', //UAT
    to_email: 'SurveillanceNW@nuvama.com',
    cc_mail: 'kale.ashwini@nuvama.com',
    // subject: "Invoice Processing Email", //LIVE
  },
  check_API: {
    method: 'get',
    maxBodyLength: Infinity,

    // url: 'https://fiberuat.nuvamapis.com/email/status/', //UAT
    url: 'https://fiber.nuvamapis.com/email/status/', //LIVE

    headers: {
      // xapikey: 'XNBgkFxEVzEdtGEJYNe6g1B9BuEtv7', //UAT
      xapikey: 'qGpk8bCdak7XeZwwuuif46V9651o3z9K193ayOwk', //LIVE
      ContentType: 'application/json',
    },
  },
};
