/**
 * Ads & analytics settings for videotoimages.codelove.in — change the IDs here; leave one empty to turn it off.
 */

/** Google AdSense publisher ID, e.g. "ca-pub-1234567890123456". */
// Off while this site runs AdMaven (lib/admaven.ts): Google may refuse AdSense next to other ad networks, and a violation
// would count against codelove.in's account. To go back, switch AdMaven off first, then put "ca-pub-1282068947061740" here.
export const ADSENSE_CLIENT: string = "";

/** Google Analytics 4 measurement ID, e.g. "G-XXXXXXXXXX". */
export const GA_MEASUREMENT_ID: string = "G-R1BVN7CYJN";
