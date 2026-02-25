export interface Breach {
    Name: string;
    Title: string;
    Domain: string;
    BreachDate: string;
    Description: string;
    LogoPath?: string;
}

// Mock data for demonstration
const MOCK_BREACHES: Breach[] = [
    {
        Name: "LinkedIn",
        Title: "LinkedIn",
        Domain: "linkedin.com",
        BreachDate: "2016-05-17",
        Description: "In May 2016, LinkedIn had 164 million email addresses and passwords exposed. The hack was originally attributed to a 2012 breach.",
        LogoPath: "https://haveibeenpwned.com/Content/Images/PwnedLogos/LinkedIn.png"
    },
    {
        Name: "Adobe",
        Title: "Adobe",
        Domain: "adobe.com",
        BreachDate: "2013-10-04",
        Description: "In October 2013, 153 million Adobe accounts were breached. The data contained internal ID, username, email, encrypted password and password hint in plain text.",
        LogoPath: "https://haveibeenpwned.com/Content/Images/PwnedLogos/Adobe.png"
    },
    {
        Name: "Canva",
        Title: "Canva",
        Domain: "canva.com",
        BreachDate: "2019-05-24",
        Description: "In May 2019, graphic-design site Canva suffered a data breach that impacted 137 million subscribers. The data included email addresses, usernames, names, cities and salted and hashed passwords.",
        LogoPath: "https://haveibeenpwned.com/Content/Images/PwnedLogos/Canva.png"
    }
];

export const checkEmail = async (email: string): Promise<Breach[]> => {
    // In a real application, you would call the HIBP API here.
    // Note: HIBP API v3 requires an API key and does not support CORS for browser calls.
    // You would typically route this through your own backend.

    // const response = await fetch(`https://haveibeenpwned.com/api/v3/breachedaccount/${email}`, {
    //   headers: {
    //     'hibp-api-key': 'YOUR_API_KEY',
    //     'user-agent': 'YourApp'
    //   }
    // });

    // For this demo, we will simulate a network request and return mock data.
    return new Promise((resolve) => {
        setTimeout(() => {
            // Simulate "pwned" for specific emails or random chance
            if (email.toLowerCase().includes("safe")) {
                resolve([]);
            } else {
                resolve(MOCK_BREACHES);
            }
        }, 1500);
    });
};

export const subscribeToNewsletter = async (email: string): Promise<void> => {
    // Simulate API call to add to email list
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log(`Subscribed ${email} to newsletter.`);
            resolve();
        }, 1000);
    });
};
