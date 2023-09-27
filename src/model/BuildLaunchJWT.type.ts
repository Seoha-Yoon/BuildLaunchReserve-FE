export interface BuildLaunchJWT {
    admin: boolean;
    exp: number;
    iat: number;
    id: number;
    iss: string;
    sub: string;
}