export interface User {
    _id: string,
    username: string,
    email: string,
    password: string,
    bio?: string,
    avatarUrl?: string,
    isPublic: boolean,
    createdAt: Date
}

export interface Project {
    _id: string,
    ownerId: string,
    title: string,
    description?: string,
    tags?: string[],
    links?: string[],
    imageUrl?: string,
    createdAt: Date
}