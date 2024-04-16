export type Person = {
    uid: string;
    first_name: string;
    last_name: string;
    locale?: string
    accepted_terms?: boolean;
    age?: number;
    phone_number?: string;
    accepted_privacy_policy?: boolean;
};

export type UpdatePersonData = Partial<Person>;