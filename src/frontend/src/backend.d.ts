import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Profile {
    name: string;
    lastSeen: bigint;
}
export interface backendInterface {
    clearProfiles(): Promise<void>;
    getAllNames(): Promise<Array<string>>;
    getAllProfiles(): Promise<Array<Profile>>;
    getLastSeen(name: string): Promise<bigint>;
    getProfile(name: string): Promise<Profile>;
    updateProfile(name: string): Promise<void>;
}
