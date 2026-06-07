import { google } from 'googleapis';

export const createOAuth2Client = () => {
    return new google.auth.OAuth2(  //initializes an OAuth client
        process.env.GOOGLE_CLIENT_ID,
        process.env.GOOGLE_CLIENT_SECRET,
        'postmessage'
    );
};

