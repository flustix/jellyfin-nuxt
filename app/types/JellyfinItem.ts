export type JellyfinItem = {
    Name?: string;
    OriginalTitle?: string;
    ServerId?: string;
    Id: string;
    Etag?: string;
    SourceType?: string;
    PlaylistItemId?: string;
    DateCreated?: string;
    DateLastMediaAdded?: string;
    ExtraType?: string;
    AirsBeforeSeasonNumber?: number;
    AirsAfterSeasonNumber?: number;
    AirsBeforeEpisodeNumber?: number;
    CanDelete?: boolean;
    CanDownload?: boolean;
    HasLyrics?: boolean;
    HasSubtitles?: boolean;
    PreferredMetadataLanguage?: string;
    PreferredMetadataCountryCode?: string;
    Container?: string;
    SortName?: string;
    ForcedSortName?: string;
    Video3DFormat?: string;
    PremiereDate?: string;
    // ExternalUrls
    MediaSources?: {
        Protocol: 'File' | 'Http' | 'Rtmp' | 'Rtps' | 'Udp' | 'Rtp' | 'Ftp';
        Id?: string;
        Path?: string;
        EncoderPath?: string;
        EncoderProtocol?: 'File' | 'Http' | 'Rtmp' | 'Rtps' | 'Udp' | 'Rtp' | 'Ftp';
        Type: 'Default' | 'Grouping' | 'Placeholder';
        Container?: string;
        Size?: number;
        Name?: string;
        IsRemote: boolean;
        ETag?: string;
        RunTimeTicks?: number;
        ReadAtNativeFramerate: boolean;
        IgnoreDts: boolean;
        IgnoreIndex: boolean;
        GenPtsInput: boolean;
        SupportsTranscoding: boolean;
        SupportsDirectStream: boolean;
        SupportsDirectPlay: boolean;
        IsInfiniteStream: boolean;
        UseMostCompatibleTranscodingProfile: boolean;
        RequiresOpening: boolean;
    }[];
    CriticRating?: number;
    ProductionLocations?: string[];
    Path?: string;

    CumulativeRunTimeTicks?: number;
    RunTimeTicks?: number;

    Number?: number;
    ChannelNumber?: string;
    IndexNumber?: number;

    ProductionYear?: number;

    IsFolder?: boolean;
    ParentId?: string;
    Type: JellyfinItemType;

    UserData?: {
        Rating?: number;
        PlayedPercentage?: number;
        UnplayedItemCount?: number;
        PlaybackPositionTicks: number;
        PlayCount: number;
        IsFavorite: boolean;
        Likes?: boolean;
        LastPlayedDate?: string;
        Played: boolean;
        Key: string;
        ItemId: string;
    };
    RecursiveItemCount?: number;
    ChildCount?: number;

    PrimaryImageAspectRatio?: number;
    Artists?: string[];
    ArtistItems?: {
        Name?: string;
        Id: string;
    }[];
    Album?: string;
    CollectionType?: JellyfinCollectionType;
    DisplayOrder?: string;
    AlbumId?: string;
    AlbumPrimaryImageTag?: string;
    SeriesPrimaryImageTag?: string;
    AlbumArtist?: string;
    AlbumArtists?: {
        Name?: string;
        Id: string;
    }[];

    ImageTags?: Record<string, string>;
    BackdropImageTags?: string[];
    ScreenshotImageTags?: string[];
    ParentLogoImageTag?: string;
    ParentArtItemId?: string;
    ParentArtImageTag?: string;
    SeriesThumbImageTag?: string;
};

export enum JellyfinCollectionType {
    Unknown = 'unknown',
    Movies = 'movies',
    TVShows = 'tvshows',
    Music = 'music',
    MusicVideos = 'musicvideos',
    Trailers = 'trailers',
    HomeVideos = 'homevideos',
    Boxsets = 'boxsets',
    Books = 'books',
    Photos = 'photos',
    LiveTV = 'livetv',
    Playlists = 'playlists',
    Folders = 'folders'
}

export enum JellyfinItemType {
    AggregateFolder = 'AggregateFolder',
    Audio = 'Audio',
    AudioBook = 'AudioBook',
    BasePluginFolder = 'BasePluginFolder',
    Book = 'Book',
    BoxSet = 'BoxSet',
    Channel = 'Channel',
    ChannelFolderItem = 'ChannelFolderItem',
    CollectionFolder = 'CollectionFolder',
    Episode = 'Episode',
    Folder = 'Folder',
    Genre = 'Genre',
    ManualPlaylistsFolder = 'ManualPlaylistsFolder',
    Movie = 'Movie',
    LiveTvChannel = 'LiveTvChannel',
    LiveTvProgram = 'LiveTvProgram',
    MusicAlbum = 'MusicAlbum',
    MusicArtist = 'MusicArtist',
    MusicGenre = 'MusicGenre',
    MusicVideo = 'MusicVideo',
    Person = 'Person',
    Photo = 'Photo',
    PhotoAlbum = 'PhotoAlbum',
    Playlist = 'Playlist',
    PlaylistsFolder = 'PlaylistsFolder',
    Program = 'Program',
    Recording = 'Recording',
    Season = 'Season',
    Series = 'Series',
    Studio = 'Studio',
    Trailer = 'Trailer',
    TvChannel = 'TvChannel',
    TvProgram = 'TvProgram',
    UserRootFolder = 'UserRootFolder',
    UserView = 'UserView',
    Video = 'Video',
    Year = 'Year'
}
