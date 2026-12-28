export interface User {
    _id: string,
    username: string,
    email: string,
    passwordHash: string,
    bio?: string,
    avatarUrl?: string,
    isPublic: boolean,
    createdAt: Date
}

export type SafeUser = Omit<User, 'passwordHash'>;

export interface Project {
    _id: string,
    ownerId: string,
    title: string,
    description?: string | undefined,
    tags?: string[],
    links?: string[],
    imageUrl?: string | undefined,
    createdAt: Date
}

export type UserDoc = Omit<User, '_id'>
export type ProjectDoc = Omit<Project, '_id'>