export default interface UserDto {
    username?: string,
    name?: string,
    location?: string,
    bio?: string,
    "avatar_url"?: string,
    titles?: string[],
    "favorite-language"?: string,
    "total-stars"?: number,
    "highest-starred"?: number,
    "public-repos"?: number,
    "perfect-repos"?: number,
    followers?: number,
    following?: number
}
