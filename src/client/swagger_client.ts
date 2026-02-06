export type Swagger = {
  "/billing/access/grant": {
    post: {
      params: {

      },
      requestBody: GrantAccessRequest,
      result: null
    }
  },
  "/billing/access/check": {
    get: {
      params: {
        usuarioId: number | undefined;
        tableAction: string | undefined;
        tableId: number | undefined;
      },
      requestBody: null,
      result: null
    }
  },
  "/Account/user/create/short": {
    post: {
      params: {

      },
      requestBody: CreateAccountShortResponse,
      result: CreateAccountResult
    }
  },
  "/Account/user/create": {
    post: {
      params: {

      },
      requestBody: CreateAccountResponse,
      result: CreateAccountResult
    }
  },
  "/Account/user/verification": {
    get: {
      params: {
        email: string | undefined;
        token: string | undefined;
      },
      requestBody: null,
      result: null
    }
  },
  "/Account/user/update": {
    put: {
      params: {

      },
      requestBody: UpdateAccountResponse,
      result: UpdateAccountResult
    }
  },
  "/Account/user/update/me": {
    put: {
      params: {

      },
      requestBody: UpdateAccountResponse,
      result: UpdateAccountResult
    }
  },
  "/Account/user/password": {
    post: {
      params: {

      },
      requestBody: UpdateAccountPasswordRequest,
      result: UpdateAccountResult
    }
  },
  "/Account": {
    get: {
      params: {

      },
      requestBody: null,
      result: UsuarioResponse
    }
  },
  "/Account/user/permissions": {
    get: {
      params: {
        action: string[] | undefined;
      },
      requestBody: null,
      result: null
    }
  },
  "/Account/user/address": {
    post: {
      params: {

      },
      requestBody: CreateAddressRelationRequest,
      result: AddressRelationResponse
    }
  },
  "/Account/user/address/me": {
    get: {
      params: {

      },
      requestBody: null,
      result: UserAddressResponse[]
    }
  },
  "/Account/user/cannot-login-courses/me": {
    get: {
      params: {

      },
      requestBody: null,
      result: boolean
    }
  },
  "/Account/user/check-data-completeness": {
    get: {
      params: {

      },
      requestBody: null,
      result: boolean
    }
  },
  "/admin/contents/artigo/paginated": {
    get: {
      params: {
        EntityKey: string | undefined;
        Search: string | undefined;
        CreatedFrom: string | undefined;
        CreatedTo: string | undefined;
        OrderBy: string | undefined;
        Include: string | undefined;
        page: number | undefined;
        pageSize: number | undefined;
        Filters: Record<string, string> | undefined;
        SourceFilters: any[] | undefined;
        Target: string | undefined;
        OnlyActives: boolean | undefined;
        GetIsHistory: boolean | undefined;
      },
      requestBody: null,
      result: ArtigoResponsePaginatedResponse
    }
  },
  "/admin/contents/artigo/url/{url}": {
    get: {
      params: {
        url: string;
      },
      requestBody: null,
      result: ArtigoResponseSharedApiResponse
    }
  },
  "/admin/contents/artigo/{id}": {
    get: {
      params: {
        id: number;
      },
      requestBody: null,
      result: ArtigoResponseSharedApiResponse
    },
    put: {
      params: {
        id: number;
      },
      requestBody: ArtigoRequest,
      result: ArtigoResponseSharedApiResponse
    },
    delete: {
      params: {
        id: number;
      },
      requestBody: null,
      result: null
    }
  },
  "/admin/contents/artigo": {
    post: {
      params: {

      },
      requestBody: ArtigoRequest,
      result: null
    }
  },
  "/Authentication": {
    post: {
      params: {

      },
      requestBody: UsuarioLoginDto,
      result: LoginResult
    }
  },
  "/Users/me": {
    get: {
      params: {

      },
      requestBody: null,
      result: UserMeDto
    }
  },
  "/auth/verify/email": {
    get: {
      params: {
        email: string | undefined;
      },
      requestBody: null,
      result: null
    }
  },
  "/auth/logout": {
    get: {
      params: {

      },
      requestBody: null,
      result: null
    }
  },
  "/auth/forgot-password": {
    post: {
      params: {

      },
      requestBody: ForgotPasswordDto,
      result: null
    }
  },
  "/forgot/change-password": {
    put: {
      params: {

      },
      requestBody: ChangePasswordForgotRequest,
      result: null
    }
  },
  "/auth/refresh-token": {
    post: {
      params: {

      },
      requestBody: null,
      result: LoginResult
    }
  },
  "/Blog/list": {
    get: {
      params: {
        category: string | undefined;
        search: string | undefined;
        tags: string | undefined;
        page: number | undefined;
      },
      requestBody: null,
      result: BlogPage
    }
  },
  "/Blog/detail/{url}": {
    get: {
      params: {
        url: string;
      },
      requestBody: null,
      result: null
    }
  },
  "/Blog/destaques": {
    get: {
      params: {
        page: number | undefined;
      },
      requestBody: null,
      result: null
    }
  },
  "/Blog/categorias": {
    get: {
      params: {

      },
      requestBody: null,
      result: null
    }
  },
  "/admin/contents/blog/paginated": {
    get: {
      params: {
        Url: string[] | undefined;
        Destaque: boolean | undefined;
        OrderBy: string | undefined;
        IsOnHold: boolean | undefined;
        DirectoyId: number | undefined;
        UserId: number | undefined;
        WithoutDirectory: boolean | undefined;
        WithoutUserId: boolean | undefined;
        EntityKey: string | undefined;
        Search: string | undefined;
        CreatedFrom: string | undefined;
        CreatedTo: string | undefined;
        Include: string | undefined;
        page: number | undefined;
        pageSize: number | undefined;
        Filters: Record<string, string> | undefined;
        SourceFilters: any[] | undefined;
        Target: string | undefined;
        OnlyActives: boolean | undefined;
        GetIsHistory: boolean | undefined;
      },
      requestBody: null,
      result: BlogResponsePaginatedResponse
    }
  },
  "/admin/contents/blog/paginated/me": {
    get: {
      params: {
        Url: string[] | undefined;
        Destaque: boolean | undefined;
        OrderBy: string | undefined;
        IsOnHold: boolean | undefined;
        DirectoyId: number | undefined;
        UserId: number | undefined;
        WithoutDirectory: boolean | undefined;
        WithoutUserId: boolean | undefined;
        EntityKey: string | undefined;
        Search: string | undefined;
        CreatedFrom: string | undefined;
        CreatedTo: string | undefined;
        Include: string | undefined;
        page: number | undefined;
        pageSize: number | undefined;
        Filters: Record<string, string> | undefined;
        SourceFilters: any[] | undefined;
        Target: string | undefined;
        OnlyActives: boolean | undefined;
        GetIsHistory: boolean | undefined;
      },
      requestBody: null,
      result: BlogResponsePaginatedResponse
    }
  },
  "/admin/contents/blog/app/paginated": {
    get: {
      params: {
        Url: string[] | undefined;
        Destaque: boolean | undefined;
        OrderBy: string | undefined;
        IsOnHold: boolean | undefined;
        DirectoyId: number | undefined;
        UserId: number | undefined;
        WithoutDirectory: boolean | undefined;
        WithoutUserId: boolean | undefined;
        EntityKey: string | undefined;
        Search: string | undefined;
        CreatedFrom: string | undefined;
        CreatedTo: string | undefined;
        Include: string | undefined;
        page: number | undefined;
        pageSize: number | undefined;
        Filters: Record<string, string> | undefined;
        SourceFilters: any[] | undefined;
        Target: string | undefined;
        OnlyActives: boolean | undefined;
        GetIsHistory: boolean | undefined;
      },
      requestBody: null,
      result: BlogResponsePaginatedResponse
    }
  },
  "/admin/contents/blog/url/{url}": {
    get: {
      params: {
        url: string;
      },
      requestBody: null,
      result: BlogResponseSharedApiResponse
    }
  },
  "/admin/contents/blog/{id}": {
    get: {
      params: {
        id: number;
      },
      requestBody: null,
      result: BlogResponseSharedApiResponse
    },
    put: {
      params: {
        id: number;
      },
      requestBody: BlogRequest,
      result: BlogResponseSharedApiResponse
    },
    delete: {
      params: {
        id: number;
      },
      requestBody: null,
      result: null
    }
  },
  "/admin/contents/blog": {
    post: {
      params: {

      },
      requestBody: BlogRequest,
      result: null
    }
  },
  "/business/paginated": {
    get: {
      params: {
        EntityKey: string | undefined;
        Search: string | undefined;
        CreatedFrom: string | undefined;
        CreatedTo: string | undefined;
        OrderBy: string | undefined;
        Include: string | undefined;
        page: number | undefined;
        pageSize: number | undefined;
        Filters: Record<string, string> | undefined;
        SourceFilters: any[] | undefined;
        Target: string | undefined;
        OnlyActives: boolean | undefined;
        GetIsHistory: boolean | undefined;
      },
      requestBody: null,
      result: BusinessResponsePaginatedResponse
    }
  },
  "/business/paginated/public": {
    get: {
      params: {
        EntityKey: string | undefined;
        Search: string | undefined;
        CreatedFrom: string | undefined;
        CreatedTo: string | undefined;
        OrderBy: string | undefined;
        Include: string | undefined;
        page: number | undefined;
        pageSize: number | undefined;
        Filters: Record<string, string> | undefined;
        SourceFilters: any[] | undefined;
        Target: string | undefined;
        OnlyActives: boolean | undefined;
        GetIsHistory: boolean | undefined;
      },
      requestBody: null,
      result: BusinessResponsePaginatedResponse
    }
  },
  "/business/id/{id}": {
    get: {
      params: {
        id: number;
      },
      requestBody: null,
      result: BusinessResponseSharedApiResponse
    }
  },
  "/business/userId/{userId}": {
    get: {
      params: {
        userId: number;
      },
      requestBody: null,
      result: BusinessResponseSharedApiResponse
    }
  },
  "/business/me": {
    get: {
      params: {

      },
      requestBody: null,
      result: BusinessResponseSharedApiResponse
    },
    put: {
      params: {

      },
      requestBody: BusinessRequest,
      result: BusinessResponseSharedApiResponse
    }
  },
  "/business/{guid}": {
    get: {
      params: {
        guid: string;
      },
      requestBody: null,
      result: BusinessResponseSharedApiResponse
    }
  },
  "/business": {
    post: {
      params: {

      },
      requestBody: BusinessRequest,
      result: null
    }
  },
  "/business/{id}": {
    put: {
      params: {
        id: number;
      },
      requestBody: BusinessRequest,
      result: BusinessResponseSharedApiResponse
    },
    delete: {
      params: {
        id: number;
      },
      requestBody: null,
      result: null
    }
  },
  "/business/switch-verify/{id}": {
    put: {
      params: {
        id: number;
      },
      requestBody: null,
      result: BusinessResponsePaginatedResponse
    }
  },
  "/business/has-business": {
    get: {
      params: {

      },
      requestBody: null,
      result: BusinessResponsePaginatedResponse
    }
  },
  "/business/validation/status": {
    get: {
      params: {

      },
      requestBody: null,
      result: BusinessValidationDtoPaginatedResponse
    }
  },
  "/admin/features/jobopportunities/Candidato/paginated": {
    get: {
      params: {
        Url: string[] | undefined;
        Destaque: boolean | undefined;
        EntityKey: string | undefined;
        Search: string | undefined;
        CreatedFrom: string | undefined;
        CreatedTo: string | undefined;
        OrderBy: string | undefined;
        Include: string | undefined;
        page: number | undefined;
        pageSize: number | undefined;
        Filters: Record<string, string> | undefined;
        SourceFilters: any[] | undefined;
        Target: string | undefined;
        OnlyActives: boolean | undefined;
        GetIsHistory: boolean | undefined;
      },
      requestBody: null,
      result: CandidatoResponsePaginatedResponse
    }
  },
  "/admin/features/jobopportunities/Candidato/url/{url}": {
    get: {
      params: {
        url: string;
      },
      requestBody: null,
      result: CandidatoResponseSharedApiResponse
    }
  },
  "/admin/features/jobopportunities/Candidato/{id}": {
    get: {
      params: {
        id: number;
      },
      requestBody: null,
      result: CandidatoResponseSharedApiResponse
    },
    put: {
      params: {
        id: number;
      },
      requestBody: CandidatoRequest,
      result: CandidatoResponseSharedApiResponse
    },
    delete: {
      params: {
        id: number;
      },
      requestBody: null,
      result: null
    }
  },
  "/admin/features/jobopportunities/Candidato": {
    post: {
      params: {

      },
      requestBody: CandidatoRequest,
      result: null
    }
  },
  "/admin/catalogs/Cargo/paginated": {
    get: {
      params: {
        setorId: number | undefined;
        EntityKey: string | undefined;
        Search: string | undefined;
        CreatedFrom: string | undefined;
        CreatedTo: string | undefined;
        OrderBy: string | undefined;
        Include: string | undefined;
        page: number | undefined;
        pageSize: number | undefined;
        Filters: Record<string, string> | undefined;
        SourceFilters: any[] | undefined;
        Target: string | undefined;
        OnlyActives: boolean | undefined;
        GetIsHistory: boolean | undefined;
      },
      requestBody: null,
      result: CargoResponsePaginatedResponse
    }
  },
  "/admin/catalogs/Cargo/paginated-by-user": {
    get: {
      params: {
        setorId: number | undefined;
        EntityKey: string | undefined;
        Search: string | undefined;
        CreatedFrom: string | undefined;
        CreatedTo: string | undefined;
        OrderBy: string | undefined;
        Include: string | undefined;
        page: number | undefined;
        pageSize: number | undefined;
        Filters: Record<string, string> | undefined;
        SourceFilters: any[] | undefined;
        Target: string | undefined;
        OnlyActives: boolean | undefined;
        GetIsHistory: boolean | undefined;
      },
      requestBody: null,
      result: CargoResponsePaginatedResponse
    }
  },
  "/admin/catalogs/Cargo/url/{url}": {
    get: {
      params: {
        url: string;
      },
      requestBody: null,
      result: CargoResponseSharedApiResponse
    }
  },
  "/admin/catalogs/Cargo/{id}": {
    get: {
      params: {
        id: number;
      },
      requestBody: null,
      result: CargoResponseSharedApiResponse
    },
    put: {
      params: {
        id: number;
      },
      requestBody: CargoRequest,
      result: CargoResponseSharedApiResponse
    },
    delete: {
      params: {
        id: number;
      },
      requestBody: null,
      result: null
    }
  },
  "/admin/catalogs/Cargo": {
    post: {
      params: {

      },
      requestBody: CargoRequest,
      result: null
    }
  },
  "/cart/add": {
    post: {
      params: {

      },
      requestBody: CartItemRequest,
      result: CartItemResponseResultPatternDto
    }
  },
  "/cart/remove": {
    post: {
      params: {

      },
      requestBody: CartItemRequest,
      result: ObjectSharedApiResponse
    }
  },
  "/cart/clear": {
    delete: {
      params: {
        guid: string | undefined;
      },
      requestBody: null,
      result: ObjectSharedApiResponse
    }
  },
  "/cart/{guid}": {
    get: {
      params: {
        guid: string;
      },
      requestBody: null,
      result: CartStructurResponseSharedApiResponse
    }
  },
  "/admin/properties/Categoria/blog/listCategories": {
    get: {
      params: {
        BlogSize: number | undefined;
        Url: string | undefined;
        EntityKey: string | undefined;
        Search: string | undefined;
        CreatedFrom: string | undefined;
        CreatedTo: string | undefined;
        OrderBy: string | undefined;
        Include: string | undefined;
        page: number | undefined;
        pageSize: number | undefined;
        Filters: Record<string, string> | undefined;
        SourceFilters: any[] | undefined;
        Target: string | undefined;
        OnlyActives: boolean | undefined;
        GetIsHistory: boolean | undefined;
      },
      requestBody: null,
      result: CategoriaResponsePaginatedResponse
    }
  },
  "/admin/properties/Categoria/paginated": {
    get: {
      params: {
        BlogSize: number | undefined;
        Url: string | undefined;
        EntityKey: string | undefined;
        Search: string | undefined;
        CreatedFrom: string | undefined;
        CreatedTo: string | undefined;
        OrderBy: string | undefined;
        Include: string | undefined;
        page: number | undefined;
        pageSize: number | undefined;
        Filters: Record<string, string> | undefined;
        SourceFilters: any[] | undefined;
        Target: string | undefined;
        OnlyActives: boolean | undefined;
        GetIsHistory: boolean | undefined;
      },
      requestBody: null,
      result: CategoriaResponsePaginatedResponse
    }
  },
  "/admin/properties/Categoria/url/{url}": {
    get: {
      params: {
        url: string;
      },
      requestBody: null,
      result: CategoriaResponseSharedApiResponse
    }
  },
  "/admin/properties/Categoria/{id}": {
    get: {
      params: {
        id: number;
      },
      requestBody: null,
      result: CategoriaResponseSharedApiResponse
    },
    put: {
      params: {
        id: number;
      },
      requestBody: CategoriaRequest,
      result: CategoriaResponseSharedApiResponse
    },
    delete: {
      params: {
        id: number;
      },
      requestBody: null,
      result: null
    }
  },
  "/admin/properties/Categoria": {
    post: {
      params: {

      },
      requestBody: CategoriaRequest,
      result: null
    }
  },
  "/api/Chat/new": {
    post: {
      params: {

      },
      requestBody: ChatNewResponse,
      result: ChatIA
    }
  },
  "/api/Chat/{guid}/message": {
    post: {
      params: {
        guid: string;
      },
      requestBody: ChatIAItemDto,
      result: ChatIAMessageResponse
    }
  },
  "/api/Chat/{guid}/messages": {
    get: {
      params: {
        guid: string;
      },
      requestBody: null,
      result: ChatIAListMessagesResponse
    }
  },
  "/api/Chat/{guid}/delete": {
    get: {
      params: {
        guid: string;
      },
      requestBody: null,
      result: null
    }
  },
  "/api/Chat/list/messages": {
    get: {
      params: {

      },
      requestBody: null,
      result: ChatListResponse
    }
  },
  "/admin/collaborators": {
    get: {
      params: {
        Role: string[] | undefined;
        Name: string | undefined;
        Sector: string | undefined;
        Position: string | undefined;
        ManagerId: number | undefined;
        ManagerSecondaryId: number | undefined;
        DirectorId: number | undefined;
        PdiId: number | undefined;
        HasAnsweredPdi: boolean | undefined;
        EntityKey: string | undefined;
        Search: string | undefined;
        CreatedFrom: string | undefined;
        CreatedTo: string | undefined;
        OrderBy: string | undefined;
        Include: string | undefined;
        page: number | undefined;
        pageSize: number | undefined;
        Filters: Record<string, string> | undefined;
        SourceFilters: any[] | undefined;
        Target: string | undefined;
        OnlyActives: boolean | undefined;
        GetIsHistory: boolean | undefined;
      },
      requestBody: null,
      result: CollaboratorDtoPaginatedResponse
    },
    post: {
      params: {

      },
      requestBody: CollaboratorCreateOrUpdateRequest,
      result: null
    }
  },
  "/admin/collaborators/{id}": {
    get: {
      params: {
        id: number;
      },
      requestBody: null,
      result: CollaboratorDtoApiResponse
    },
    put: {
      params: {
        id: number;
      },
      requestBody: CollaboratorCreateOrUpdateRequest,
      result: CollaboratorDtoApiResponse
    },
    delete: {
      params: {
        id: number;
      },
      requestBody: null,
      result: null
    }
  },
  "/admin/collaborators/export-collaborators": {
    get: {
      params: {
        Role: string[] | undefined;
        Name: string | undefined;
        Sector: string | undefined;
        Position: string | undefined;
        ManagerId: number | undefined;
        ManagerSecondaryId: number | undefined;
        DirectorId: number | undefined;
        PdiId: number | undefined;
        HasAnsweredPdi: boolean | undefined;
        EntityKey: string | undefined;
        Search: string | undefined;
        CreatedFrom: string | undefined;
        CreatedTo: string | undefined;
        OrderBy: string | undefined;
        Include: string | undefined;
        page: number | undefined;
        pageSize: number | undefined;
        Filters: Record<string, string> | undefined;
        SourceFilters: any[] | undefined;
        Target: string | undefined;
        OnlyActives: boolean | undefined;
        GetIsHistory: boolean | undefined;
      },
      requestBody: null,
      result: null
    }
  },
  "/admin/collaborators/export-manager": {
    get: {
      params: {
        Role: string[] | undefined;
        Name: string | undefined;
        Sector: string | undefined;
        Position: string | undefined;
        ManagerId: number | undefined;
        ManagerSecondaryId: number | undefined;
        DirectorId: number | undefined;
        PdiId: number | undefined;
        HasAnsweredPdi: boolean | undefined;
        EntityKey: string | undefined;
        Search: string | undefined;
        CreatedFrom: string | undefined;
        CreatedTo: string | undefined;
        OrderBy: string | undefined;
        Include: string | undefined;
        page: number | undefined;
        pageSize: number | undefined;
        Filters: Record<string, string> | undefined;
        SourceFilters: any[] | undefined;
        Target: string | undefined;
        OnlyActives: boolean | undefined;
        GetIsHistory: boolean | undefined;
      },
      requestBody: null,
      result: null
    }
  },
  "/admin/collaborators/my-evaluations": {
    get: {
      params: {
        page: number | undefined;
        pageSize: number | undefined;
        HasResponded: boolean | undefined;
      },
      requestBody: null,
      result: MyEvaluationResponseDtoPaginatedResponse
    }
  },
  "/Configs": {
    get: {
      params: {

      },
      requestBody: null,
      result: null
    }
  },
  "/configurations": {
    get: {
      params: {

      },
      requestBody: null,
      result: ConfigurationResult
    }
  },
  "/admin/configuration-settings/paginated": {
    get: {
      params: {
        Scope: string | undefined;
        Key: string | undefined;
        SeedVersion: string | undefined;
        EntityKey: string | undefined;
        Search: string | undefined;
        CreatedFrom: string | undefined;
        CreatedTo: string | undefined;
        OrderBy: string | undefined;
        Include: string | undefined;
        page: number | undefined;
        pageSize: number | undefined;
        Filters: Record<string, string> | undefined;
        SourceFilters: any[] | undefined;
        Target: string | undefined;
        OnlyActives: boolean | undefined;
        GetIsHistory: boolean | undefined;
      },
      requestBody: null,
      result: ConfigurationSettingResponsePaginatedResponse
    }
  },
  "/admin/configuration-settings/{id}": {
    get: {
      params: {
        id: number;
      },
      requestBody: null,
      result: ConfigurationSettingResponseSharedApiResponse
    },
    put: {
      params: {
        id: number;
      },
      requestBody: ConfigurationSettingRequest,
      result: ConfigurationSettingResponseSharedApiResponse
    },
    delete: {
      params: {
        id: number;
      },
      requestBody: null,
      result: null
    }
  },
  "/admin/configuration-settings/key/{key}": {
    get: {
      params: {
        key: string;
      },
      requestBody: null,
      result: ConfigurationSettingResponseSharedApiResponse
    }
  },
  "/admin/configuration-settings": {
    post: {
      params: {

      },
      requestBody: ConfigurationSettingRequest,
      result: null
    }
  },
  "/admin/configuration-tokens/paginated": {
    get: {
      params: {
        Key: string | undefined;
        Provider: string | undefined;
        IsSeed: boolean | undefined;
        IsVisible: boolean | undefined;
        EntityKey: string | undefined;
        Search: string | undefined;
        CreatedFrom: string | undefined;
        CreatedTo: string | undefined;
        OrderBy: string | undefined;
        Include: string | undefined;
        page: number | undefined;
        pageSize: number | undefined;
        Filters: Record<string, string> | undefined;
        SourceFilters: any[] | undefined;
        Target: string | undefined;
        OnlyActives: boolean | undefined;
        GetIsHistory: boolean | undefined;
      },
      requestBody: null,
      result: ConfigurationTokenResponsePaginatedResponse
    }
  },
  "/admin/configuration-tokens/{id}": {
    get: {
      params: {
        id: number;
      },
      requestBody: null,
      result: ConfigurationTokenResponseSharedApiResponse
    },
    put: {
      params: {
        id: number;
      },
      requestBody: ConfigurationTokenRequest,
      result: ConfigurationTokenResponseSharedApiResponse
    },
    delete: {
      params: {
        id: number;
      },
      requestBody: null,
      result: null
    }
  },
  "/admin/configuration-tokens/key/{key}": {
    get: {
      params: {
        key: string;
      },
      requestBody: null,
      result: ConfigurationTokenResponseSharedApiResponse
    }
  },
  "/admin/configuration-tokens": {
    post: {
      params: {

      },
      requestBody: ConfigurationTokenRequest,
      result: null
    }
  },
  "/admin/constants/sectors": {
    get: {
      params: {
        position: string | undefined;
      },
      requestBody: null,
      result: null
    }
  },
  "/admin/constants/positions": {
    get: {
      params: {
        sector: string | undefined;
      },
      requestBody: null,
      result: null
    }
  },
  "/constants/educationconstants/lesson-status": {
    get: {
      params: {

      },
      requestBody: null,
      result: null
    }
  },
  "/constants/educationconstants/lesson-types": {
    get: {
      params: {

      },
      requestBody: null,
      result: null
    }
  },
  "/constants/educationconstants/video-sources": {
    get: {
      params: {

      },
      requestBody: null,
      result: null
    }
  },
  "/constants/educationconstants/lessons-level": {
    get: {
      params: {

      },
      requestBody: null,
      result: null
    }
  },
  "/constants/educationconstants/module-types": {
    get: {
      params: {

      },
      requestBody: null,
      result: null
    }
  },
  "/admin/catalogs/Contact/paginated": {
    get: {
      params: {
        EntityKey: string | undefined;
        Search: string | undefined;
        CreatedFrom: string | undefined;
        CreatedTo: string | undefined;
        OrderBy: string | undefined;
        Include: string | undefined;
        page: number | undefined;
        pageSize: number | undefined;
        Filters: Record<string, string> | undefined;
        SourceFilters: any[] | undefined;
        Target: string | undefined;
        OnlyActives: boolean | undefined;
        GetIsHistory: boolean | undefined;
      },
      requestBody: null,
      result: ContactResponsePaginatedResponse
    }
  },
  "/admin/catalogs/Contact/url/{url}": {
    get: {
      params: {
        url: string;
      },
      requestBody: null,
      result: null
    }
  },
  "/admin/catalogs/Contact/{id}": {
    get: {
      params: {
        id: number;
      },
      requestBody: null,
      result: ContactResponseSharedApiResponse
    },
    put: {
      params: {
        id: number;
      },
      requestBody: ContactRequest,
      result: ContactResponseSharedApiResponse
    },
    delete: {
      params: {
        id: number;
      },
      requestBody: null,
      result: null
    }
  },
  "/admin/catalogs/Contact": {
    post: {
      params: {

      },
      requestBody: ContactRequest,
      result: null
    }
  },
  "/admin/billing/coupons/paginated": {
    get: {
      params: {
        page: number | undefined;
        pageSize: number | undefined;
      },
      requestBody: null,
      result: CouponResponsePaginatedResponse
    }
  },
  "/admin/billing/coupons/{id}": {
    get: {
      params: {
        id: number;
      },
      requestBody: null,
      result: CouponResponseSharedApiResponse
    },
    put: {
      params: {
        id: number;
      },
      requestBody: CouponRequest,
      result: CouponResponseSharedApiResponse
    },
    delete: {
      params: {
        id: number;
      },
      requestBody: null,
      result: null
    }
  },
  "/admin/billing/coupons/code/{code}": {
    get: {
      params: {
        code: string;
      },
      requestBody: null,
      result: CouponResponse[]
    }
  },
  "/admin/billing/coupons": {
    post: {
      params: {

      },
      requestBody: CouponRequest,
      result: null
    }
  },
  "/admin/billing/coupons/types": {
    get: {
      params: {

      },
      requestBody: null,
      result: CouponTypeResponse[]
    }
  },
  "/education/course-module/paginated": {
    get: {
      params: {
        EntityKey: string | undefined;
        Search: string | undefined;
        CreatedFrom: string | undefined;
        CreatedTo: string | undefined;
        OrderBy: string | undefined;
        Include: string | undefined;
        page: number | undefined;
        pageSize: number | undefined;
        Filters: Record<string, string> | undefined;
        SourceFilters: any[] | undefined;
        Target: string | undefined;
        OnlyActives: boolean | undefined;
        GetIsHistory: boolean | undefined;
      },
      requestBody: null,
      result: CourseModuleResponsePaginatedResponse
    }
  },
  "/education/course-module/{id}": {
    get: {
      params: {
        id: number;
      },
      requestBody: null,
      result: CourseModuleResponseSharedApiResponse
    },
    put: {
      params: {
        id: number;
      },
      requestBody: CourseModuleRequest,
      result: CourseModuleResponseSharedApiResponse
    },
    delete: {
      params: {
        id: number;
      },
      requestBody: null,
      result: null
    }
  },
  "/education/course-module": {
    post: {
      params: {

      },
      requestBody: CourseModuleRequest,
      result: null
    }
  },
  "/education/course/paginated": {
    get: {
      params: {
        OnlyHighlight: boolean | undefined;
        CategoryId: number | undefined;
        EntityKey: string | undefined;
        Search: string | undefined;
        CreatedFrom: string | undefined;
        CreatedTo: string | undefined;
        OrderBy: string | undefined;
        Include: string | undefined;
        page: number | undefined;
        pageSize: number | undefined;
        Filters: Record<string, string> | undefined;
        SourceFilters: any[] | undefined;
        Target: string | undefined;
        OnlyActives: boolean | undefined;
        GetIsHistory: boolean | undefined;
      },
      requestBody: null,
      result: CourseShortResponsePaginatedResponse
    }
  },
  "/education/course/resume-paginated": {
    get: {
      params: {
        OnlyHighlight: boolean | undefined;
        CategoryId: number | undefined;
        EntityKey: string | undefined;
        Search: string | undefined;
        CreatedFrom: string | undefined;
        CreatedTo: string | undefined;
        OrderBy: string | undefined;
        Include: string | undefined;
        page: number | undefined;
        pageSize: number | undefined;
        Filters: Record<string, string> | undefined;
        SourceFilters: any[] | undefined;
        Target: string | undefined;
        OnlyActives: boolean | undefined;
        GetIsHistory: boolean | undefined;
      },
      requestBody: null,
      result: CourseResumeResponsePaginatedResponse
    }
  },
  "/education/course/combo-paginated": {
    get: {
      params: {
        OnlyHighlight: boolean | undefined;
        CategoryId: number | undefined;
        EntityKey: string | undefined;
        Search: string | undefined;
        CreatedFrom: string | undefined;
        CreatedTo: string | undefined;
        OrderBy: string | undefined;
        Include: string | undefined;
        page: number | undefined;
        pageSize: number | undefined;
        Filters: Record<string, string> | undefined;
        SourceFilters: any[] | undefined;
        Target: string | undefined;
        OnlyActives: boolean | undefined;
        GetIsHistory: boolean | undefined;
      },
      requestBody: null,
      result: CourseResumeResponsePaginatedResponse
    }
  },
  "/education/course/paginated-category": {
    get: {
      params: {
        OnlyHighlight: boolean | undefined;
        CategoryId: number | undefined;
        EntityKey: string | undefined;
        Search: string | undefined;
        CreatedFrom: string | undefined;
        CreatedTo: string | undefined;
        OrderBy: string | undefined;
        Include: string | undefined;
        page: number | undefined;
        pageSize: number | undefined;
        Filters: Record<string, string> | undefined;
        SourceFilters: any[] | undefined;
        Target: string | undefined;
        OnlyActives: boolean | undefined;
        GetIsHistory: boolean | undefined;
      },
      requestBody: null,
      result: CourseCategoryGroupResponsePaginatedResponse
    }
  },
  "/education/course/paginated-category-special": {
    get: {
      params: {
        OnlyHighlight: boolean | undefined;
        CategoryId: number | undefined;
        EntityKey: string | undefined;
        Search: string | undefined;
        CreatedFrom: string | undefined;
        CreatedTo: string | undefined;
        OrderBy: string | undefined;
        Include: string | undefined;
        page: number | undefined;
        pageSize: number | undefined;
        Filters: Record<string, string> | undefined;
        SourceFilters: any[] | undefined;
        Target: string | undefined;
        OnlyActives: boolean | undefined;
        GetIsHistory: boolean | undefined;
      },
      requestBody: null,
      result: CourseCategoryGroupResponsePaginatedResponse
    }
  },
  "/education/course/url/{url}": {
    get: {
      params: {
        url: string;
      },
      requestBody: null,
      result: CourseResponseSharedApiResponse
    }
  },
  "/education/course/by-id/{id}": {
    get: {
      params: {
        id: number;
      },
      requestBody: null,
      result: CourseResponseSharedApiResponse
    }
  },
  "/education/course/{guid}": {
    get: {
      params: {
        guid: string;
      },
      requestBody: null,
      result: CourseResponseSharedApiResponse
    }
  },
  "/education/course": {
    post: {
      params: {

      },
      requestBody: CourseRequest,
      result: null
    }
  },
  "/education/course/{id}": {
    put: {
      params: {
        id: number;
      },
      requestBody: CourseRequest,
      result: CourseResponseSharedApiResponse
    },
    delete: {
      params: {
        id: number;
      },
      requestBody: null,
      result: null
    }
  },
  "/education/course/user-course": {
    put: {
      params: {

      },
      requestBody: UserCourseSiteRequest,
      result: UserCourseResponseSharedApiResponse
    }
  },
  "/education/course/student": {
    get: {
      params: {
        RoleGate: string | undefined;
        courseGuid: string | undefined;
        EntityKey: string | undefined;
        Search: string | undefined;
        CreatedFrom: string | undefined;
        CreatedTo: string | undefined;
        OrderBy: string | undefined;
        Include: string | undefined;
        page: number | undefined;
        pageSize: number | undefined;
        Filters: Record<string, string> | undefined;
        SourceFilters: any[] | undefined;
        Target: string | undefined;
        OnlyActives: boolean | undefined;
        GetIsHistory: boolean | undefined;
      },
      requestBody: null,
      result: UserCourseResponseShortPaginatedResponse
    }
  },
  "/education/course/student-inbuilk": {
    get: {
      params: {
        RoleGate: string | undefined;
        courseGuid: string | undefined;
        EntityKey: string | undefined;
        Search: string | undefined;
        CreatedFrom: string | undefined;
        CreatedTo: string | undefined;
        OrderBy: string | undefined;
        Include: string | undefined;
        page: number | undefined;
        pageSize: number | undefined;
        Filters: Record<string, string> | undefined;
        SourceFilters: any[] | undefined;
        Target: string | undefined;
        OnlyActives: boolean | undefined;
        GetIsHistory: boolean | undefined;
      },
      requestBody: null,
      result: UserCourseGroupResponsePaginatedResponse
    }
  },
  "/education/course/marketing-campaign": {
    get: {
      params: {

      },
      requestBody: null,
      result: boolean
    }
  },
  "/education/course/save-user-course": {
    post: {
      params: {
        courseId: number | undefined;
        userId: number | undefined;
      },
      requestBody: null,
      result: boolean
    }
  },
  "/education/course/save-certificate-template": {
    post: {
      params: {
        courseGuid: string | undefined;
      },
      requestBody: CourseCertificateRequest,
      result: StringSharedApiResponse
    }
  },
  "/education/course/save-user-course-token": {
    post: {
      params: {
        userCourseId: number | undefined;
      },
      requestBody: null,
      result: StringSharedApiResponse
    }
  },
  "/education/course/get-certificate-template": {
    get: {
      params: {
        courseGuid: string | undefined;
      },
      requestBody: null,
      result: CourseCertificateResponse
    }
  },
  "/education/course/get-certificate-with-token": {
    get: {
      params: {
        userCourseGuid: string | undefined;
        token: string | undefined;
      },
      requestBody: null,
      result: CourseCertificateResponse
    }
  },
  "/admin/curso/paginated": {
    get: {
      params: {
        EntityKey: string | undefined;
        Search: string | undefined;
        CreatedFrom: string | undefined;
        CreatedTo: string | undefined;
        OrderBy: string | undefined;
        Include: string | undefined;
        page: number | undefined;
        pageSize: number | undefined;
        Filters: Record<string, string> | undefined;
        SourceFilters: any[] | undefined;
        Target: string | undefined;
        OnlyActives: boolean | undefined;
        GetIsHistory: boolean | undefined;
      },
      requestBody: null,
      result: CursoResponsePaginatedResponse
    }
  },
  "/admin/curso/url/{url}": {
    get: {
      params: {
        url: string;
      },
      requestBody: null,
      result: CursoResponseSharedApiResponse
    }
  },
  "/admin/curso/{id}": {
    get: {
      params: {
        id: number;
      },
      requestBody: null,
      result: CursoResponseSharedApiResponse
    },
    put: {
      params: {
        id: number;
      },
      requestBody: CursoRequest,
      result: CursoResponseSharedApiResponse
    },
    delete: {
      params: {
        id: number;
      },
      requestBody: null,
      result: null
    }
  },
  "/admin/curso": {
    post: {
      params: {

      },
      requestBody: CursoRequest,
      result: null
    }
  },
  "/admin/core/dbinitiator": {
    get: {
      params: {

      },
      requestBody: null,
      result: null
    },
    post: {
      params: {

      },
      requestBody: StoreRequest,
      result: null
    }
  },
  "/admin/contents/depoimento/paginated": {
    get: {
      params: {
        EntityKey: string | undefined;
        Search: string | undefined;
        CreatedFrom: string | undefined;
        CreatedTo: string | undefined;
        OrderBy: string | undefined;
        Include: string | undefined;
        page: number | undefined;
        pageSize: number | undefined;
        Filters: Record<string, string> | undefined;
        SourceFilters: any[] | undefined;
        Target: string | undefined;
        OnlyActives: boolean | undefined;
        GetIsHistory: boolean | undefined;
      },
      requestBody: null,
      result: DepoimentoResponsePaginatedResponse
    }
  },
  "/admin/contents/depoimento/url/{url}": {
    get: {
      params: {
        url: string;
      },
      requestBody: null,
      result: DepoimentoResponseSharedApiResponse
    }
  },
  "/admin/contents/depoimento/{id}": {
    get: {
      params: {
        id: number;
      },
      requestBody: null,
      result: DepoimentoResponseSharedApiResponse
    },
    put: {
      params: {
        id: number;
      },
      requestBody: DepoimentoRequest,
      result: DepoimentoResponseSharedApiResponse
    },
    delete: {
      params: {
        id: number;
      },
      requestBody: null,
      result: null
    }
  },
  "/admin/contents/depoimento": {
    post: {
      params: {

      },
      requestBody: DepoimentoRequest,
      result: null
    }
  },
  "/admin/directories/directory/paginated": {
    get: {
      params: {
        Url: string[] | undefined;
        price: {
            priceBRLMin: any | undefined;
            priceBRLMax: any | undefined;
          };
        Locality: {
            UF: string | undefined;
            Localidade: string | undefined;
          };
        Destaque: boolean | undefined;
        Filters: Record<string, string> | undefined;
        MinRating: any | undefined;
        MaxRating: any | undefined;
        IsOnHold: boolean | undefined;
        UsuarioId: number | undefined;
        BusinessId: number | undefined;
        isExpired: boolean | undefined;
        FirstPageHighlight: boolean | undefined;
        EntityKey: string | undefined;
        Search: string | undefined;
        CreatedFrom: string | undefined;
        CreatedTo: string | undefined;
        OrderBy: string | undefined;
        Include: string | undefined;
        page: number | undefined;
        pageSize: number | undefined;
        SourceFilters: any[] | undefined;
        Target: string | undefined;
        OnlyActives: boolean | undefined;
        GetIsHistory: boolean | undefined;
      },
      requestBody: null,
      result: DirectoryResponsePaginatedResponse
    }
  },
  "/admin/directories/directory/paginated/me": {
    get: {
      params: {
        Url: string[] | undefined;
        price: {
            priceBRLMin: any | undefined;
            priceBRLMax: any | undefined;
          };
        Locality: {
            UF: string | undefined;
            Localidade: string | undefined;
          };
        Destaque: boolean | undefined;
        Filters: Record<string, string> | undefined;
        MinRating: any | undefined;
        MaxRating: any | undefined;
        IsOnHold: boolean | undefined;
        UsuarioId: number | undefined;
        BusinessId: number | undefined;
        isExpired: boolean | undefined;
        FirstPageHighlight: boolean | undefined;
        EntityKey: string | undefined;
        Search: string | undefined;
        CreatedFrom: string | undefined;
        CreatedTo: string | undefined;
        OrderBy: string | undefined;
        Include: string | undefined;
        page: number | undefined;
        pageSize: number | undefined;
        SourceFilters: any[] | undefined;
        Target: string | undefined;
        OnlyActives: boolean | undefined;
        GetIsHistory: boolean | undefined;
      },
      requestBody: null,
      result: DirectoryResponsePaginatedResponse
    }
  },
  "/admin/directories/directory/pendent": {
    get: {
      params: {
        Url: string[] | undefined;
        price: {
            priceBRLMin: any | undefined;
            priceBRLMax: any | undefined;
          };
        Locality: {
            UF: string | undefined;
            Localidade: string | undefined;
          };
        Destaque: boolean | undefined;
        Filters: Record<string, string> | undefined;
        MinRating: any | undefined;
        MaxRating: any | undefined;
        IsOnHold: boolean | undefined;
        UsuarioId: number | undefined;
        BusinessId: number | undefined;
        isExpired: boolean | undefined;
        FirstPageHighlight: boolean | undefined;
        EntityKey: string | undefined;
        Search: string | undefined;
        CreatedFrom: string | undefined;
        CreatedTo: string | undefined;
        OrderBy: string | undefined;
        Include: string | undefined;
        page: number | undefined;
        pageSize: number | undefined;
        SourceFilters: any[] | undefined;
        Target: string | undefined;
        OnlyActives: boolean | undefined;
        GetIsHistory: boolean | undefined;
      },
      requestBody: null,
      result: DirectoryResponsePaginatedResponse
    }
  },
  "/admin/directories/directory/app/paginated": {
    post: {
      params: {

      },
      requestBody: DirectorySearchRequest,
      result: DirectoryResponsePaginatedResponse
    }
  },
  "/admin/directories/directory/locales": {
    get: {
      params: {

      },
      requestBody: null,
      result: null
    }
  },
  "/admin/directories/directory/{id}": {
    get: {
      params: {
        id: number;
      },
      requestBody: null,
      result: DirectoryResponseSharedApiResponse
    },
    put: {
      params: {
        id: number;
      },
      requestBody: DirectoryUpdateRequest,
      result: DirectoryResponseSharedApiResponse
    },
    delete: {
      params: {
        id: number;
      },
      requestBody: null,
      result: null
    }
  },
  "/admin/directories/directory/url/{url}": {
    get: {
      params: {
        url: string;
        'entityKey[]': string[] | undefined;
      },
      requestBody: null,
      result: DirectoryResponseSharedApiResponse
    }
  },
  "/admin/directories/directory/guid/{guid}": {
    get: {
      params: {
        guid: string;
        'entityKey[]': string[] | undefined;
      },
      requestBody: null,
      result: DirectoryResponseSharedApiResponse
    }
  },
  "/admin/directories/directory": {
    post: {
      params: {

      },
      requestBody: DirectoryRequest,
      result: null
    }
  },
  "/admin/directories/directory/create/publisher": {
    post: {
      params: {

      },
      requestBody: DirectoryRequest,
      result: null
    }
  },
  "/admin/directories/directory/update/publisher": {
    put: {
      params: {

      },
      requestBody: DirectoryUpdateRequest,
      result: null
    }
  },
  "/admin/directories/directory/publisher/me": {
    get: {
      params: {

      },
      requestBody: null,
      result: null
    }
  },
  "/admin/directories/directory/{id}/duplicate": {
    post: {
      params: {
        id: number;
      },
      requestBody: null,
      result: DirectoryResponseSharedApiResponse
    }
  },
  "/admin/directories/directory/{id}/control-pause": {
    put: {
      params: {
        id: number;
      },
      requestBody: null,
      result: DirectoryResponseSharedApiResponse
    }
  },
  "/admin/directories/directory/employees": {
    get: {
      params: {

      },
      requestBody: null,
      result: EmployeeResponse[]
    }
  },
  "/admin/directories/directory/boats": {
    get: {
      params: {

      },
      requestBody: null,
      result: EmployeeResponse[]
    }
  },
  "/admin/drive/file": {
    post: {
      params: {

      },
      requestBody: DriveFileCreateRequest,
      result: null
    }
  },
  "/admin/drive/file/{id}": {
    put: {
      params: {
        id: number;
      },
      requestBody: DriveFileUpdateRequest,
      result: DriveFileResponseApiResponse
    },
    delete: {
      params: {
        id: number;
      },
      requestBody: null,
      result: null
    },
    get: {
      params: {
        id: number;
      },
      requestBody: null,
      result: DriveFileResponseApiResponse
    }
  },
  "/admin/drive/file/guid/{fileId}": {
    get: {
      params: {
        fileId: string;
      },
      requestBody: null,
      result: DriveFileResponseApiResponse
    }
  },
  "/admin/drive/folder/paginated": {
    get: {
      params: {
        EntityKey: string | undefined;
        Search: string | undefined;
        CreatedFrom: string | undefined;
        CreatedTo: string | undefined;
        OrderBy: string | undefined;
        Include: string | undefined;
        page: number | undefined;
        pageSize: number | undefined;
        Filters: Record<string, string> | undefined;
        SourceFilters: any[] | undefined;
        Target: string | undefined;
      },
      requestBody: null,
      result: DriveFolderResponsePaginatedResponse
    }
  },
  "/admin/drive/folder/{folderId}/contents": {
    get: {
      params: {
        folderId: string;
      },
      requestBody: null,
      result: DriveFolderContentsResponseApiResponse
    }
  },
  "/admin/drive/folder/{folderId}/public-contents": {
    get: {
      params: {
        folderId: string;
      },
      requestBody: null,
      result: DriveFolderContentsResponseApiResponse
    }
  },
  "/admin/drive/folder/public-contents/by-name/{folderName}": {
    get: {
      params: {
        folderName: string;
      },
      requestBody: null,
      result: DriveFolderContentsResponseApiResponse
    }
  },
  "/admin/drive/folder": {
    post: {
      params: {

      },
      requestBody: DriveFolderCreateRequest,
      result: null
    }
  },
  "/admin/drive/folder/{id}": {
    put: {
      params: {
        id: number;
      },
      requestBody: DriveFolderUpdateRequest,
      result: DriveFolderResponseApiResponse
    },
    delete: {
      params: {
        id: number;
      },
      requestBody: null,
      result: null
    }
  },
  "/admin/drive/folder/highlights/{folderType}/{sourceGuid}contents": {
    get: {
      params: {
        folderType: string;
        sourceGuid: string;
      },
      requestBody: null,
      result: DriveFolderContentsResponseApiResponse
    }
  },
  "/admin/drive/permission/eligible-users": {
    get: {
      params: {

      },
      requestBody: null,
      result: UsuarioSelectResponseListApiResponse
    }
  },
  "/admin/drive/permission": {
    post: {
      params: {

      },
      requestBody: DrivePermissionRequest,
      result: null
    }
  },
  "/admin/drive/permission/{id}": {
    delete: {
      params: {
        id: number;
      },
      requestBody: null,
      result: null
    }
  },
  "/admin/drive/permission/folder/{folderId}": {
    get: {
      params: {
        folderId: string;
      },
      requestBody: null,
      result: DrivePermissionUserResponseListApiResponse
    }
  },
  "/admin/drive/permission/file/{fileId}": {
    get: {
      params: {
        fileId: string;
      },
      requestBody: null,
      result: DrivePermissionUserResponseListApiResponse
    }
  },
  "/admin/dynamic/entityrelation/paginated": {
    get: {
      params: {
        RelationType: string | undefined;
        EntityKey: string | undefined;
        Url: string | undefined;
        SourceTable: string | undefined;
        SourceId: number | undefined;
        TargetTable: string | undefined;
        TargetId: number | undefined;
        Search: string | undefined;
        CreatedFrom: string | undefined;
        CreatedTo: string | undefined;
        OrderBy: string | undefined;
        Include: string | undefined;
        page: number | undefined;
        pageSize: number | undefined;
        Filters: Record<string, string> | undefined;
        SourceFilters: any[] | undefined;
        Target: string | undefined;
        OnlyActives: boolean | undefined;
        GetIsHistory: boolean | undefined;
      },
      requestBody: null,
      result: EntityRelationResponsePaginatedResponse
    }
  },
  "/admin/dynamic/entityrelation/GetRelations": {
    post: {
      params: {

      },
      requestBody: RelatedParams,
      result: EntityRelationResponsePaginatedResponse
    }
  },
  "/admin/dynamic/entityrelation/url/{url}": {
    get: {
      params: {
        url: string;
      },
      requestBody: null,
      result: EntityRelationResponseSharedApiResponse
    }
  },
  "/admin/dynamic/entityrelation/{id}": {
    get: {
      params: {
        id: number;
      },
      requestBody: null,
      result: EntityRelationResponseSharedApiResponse
    },
    put: {
      params: {
        id: number;
      },
      requestBody: EntityRelationRequest,
      result: EntityRelationResponseSharedApiResponse
    },
    delete: {
      params: {
        id: number;
      },
      requestBody: null,
      result: null
    }
  },
  "/admin/dynamic/entityrelation": {
    post: {
      params: {

      },
      requestBody: EntityRelationRequest,
      result: null
    }
  },
  "/admin/dynamic/entityrelation/delete/publisher/{id}": {
    delete: {
      params: {
        id: number;
      },
      requestBody: null,
      result: null
    }
  },
  "/admin/dynamic/entitytree": {
    post: {
      params: {

      },
      requestBody: HierarchyRequest,
      result: RelationNodeResponseApiResponse
    }
  },
  "/admin/dynamic/entitytree/available-services": {
    get: {
      params: {
        targetId: number | undefined;
        targetTable: string | undefined;
        entityKeyA: string | undefined;
        entityKeyB: string | undefined;
        professionIds: number[] | undefined;
      },
      requestBody: null,
      result: CategoriaResponseIEnumerableApiResponse
    }
  },
  "/admin/dynamic/entitytree/slot": {
    put: {
      params: {

      },
      requestBody: EntityRelationSlotRequest,
      result: null
    }
  },
  "/utils/enums": {
    get: {
      params: {
        name: string | undefined;
      },
      requestBody: null,
      result: null
    }
  },
  "/admin/catalogs/equipe/paginated": {
    get: {
      params: {
        EntityKey: string | undefined;
        Search: string | undefined;
        CreatedFrom: string | undefined;
        CreatedTo: string | undefined;
        OrderBy: string | undefined;
        Include: string | undefined;
        page: number | undefined;
        pageSize: number | undefined;
        Filters: Record<string, string> | undefined;
        SourceFilters: any[] | undefined;
        Target: string | undefined;
        OnlyActives: boolean | undefined;
        GetIsHistory: boolean | undefined;
      },
      requestBody: null,
      result: EquipeResponsePaginatedResponse
    }
  },
  "/admin/catalogs/equipe/url/{url}": {
    get: {
      params: {
        url: string;
      },
      requestBody: null,
      result: EquipeResponseSharedApiResponse
    }
  },
  "/admin/catalogs/equipe/{id}": {
    get: {
      params: {
        id: number;
      },
      requestBody: null,
      result: EquipeResponseSharedApiResponse
    },
    put: {
      params: {
        id: number;
      },
      requestBody: EquipeRequest,
      result: EquipeResponseSharedApiResponse
    },
    delete: {
      params: {
        id: number;
      },
      requestBody: null,
      result: null
    }
  },
  "/admin/catalogs/equipe": {
    post: {
      params: {

      },
      requestBody: EquipeRequest,
      result: null
    }
  },
  "/admin/contents/faq/paginated": {
    get: {
      params: {
        EntityKey: string | undefined;
        Search: string | undefined;
        CreatedFrom: string | undefined;
        CreatedTo: string | undefined;
        OrderBy: string | undefined;
        Include: string | undefined;
        page: number | undefined;
        pageSize: number | undefined;
        Filters: Record<string, string> | undefined;
        SourceFilters: any[] | undefined;
        Target: string | undefined;
        OnlyActives: boolean | undefined;
        GetIsHistory: boolean | undefined;
      },
      requestBody: null,
      result: FaqResponsePaginatedResponse
    }
  },
  "/admin/contents/faq/url/{url}": {
    get: {
      params: {
        url: string;
      },
      requestBody: null,
      result: FaqResponseSharedApiResponse
    }
  },
  "/admin/contents/faq/{id}": {
    get: {
      params: {
        id: number;
      },
      requestBody: null,
      result: FaqResponseSharedApiResponse
    },
    put: {
      params: {
        id: number;
      },
      requestBody: FaqRequest,
      result: FaqResponseSharedApiResponse
    },
    delete: {
      params: {
        id: number;
      },
      requestBody: null,
      result: null
    }
  },
  "/admin/contents/faq": {
    post: {
      params: {

      },
      requestBody: FaqRequest,
      result: null
    }
  },
  "/favorite/paginated": {
    get: {
      params: {
        EntityKey: string | undefined;
        Search: string | undefined;
        CreatedFrom: string | undefined;
        CreatedTo: string | undefined;
        OrderBy: string | undefined;
        Include: string | undefined;
        page: number | undefined;
        pageSize: number | undefined;
        Filters: Record<string, string> | undefined;
        SourceFilters: any[] | undefined;
        Target: string | undefined;
        OnlyActives: boolean | undefined;
        GetIsHistory: boolean | undefined;
      },
      requestBody: null,
      result: FavoriteResponsePaginatedResponse
    }
  },
  "/userfavorite/paginated": {
    get: {
      params: {
        EntityKey: string | undefined;
        Search: string | undefined;
        CreatedFrom: string | undefined;
        CreatedTo: string | undefined;
        OrderBy: string | undefined;
        Include: string | undefined;
        page: number | undefined;
        pageSize: number | undefined;
        Filters: Record<string, string> | undefined;
        SourceFilters: any[] | undefined;
        Target: string | undefined;
        OnlyActives: boolean | undefined;
        GetIsHistory: boolean | undefined;
      },
      requestBody: null,
      result: UserFavoriteResponsePaginatedResponse
    }
  },
  "/favorite/{id}": {
    get: {
      params: {
        id: number;
      },
      requestBody: null,
      result: FavoriteResponseSharedApiResponse
    },
    put: {
      params: {
        id: number;
      },
      requestBody: FavoriteRequest,
      result: null
    }
  },
  "/userfavorite/{id}": {
    put: {
      params: {
        id: number;
      },
      requestBody: UserFavoriteRequest,
      result: null
    },
    get: {
      params: {
        id: number;
      },
      requestBody: null,
      result: UserFavoriteResponseSharedApiResponse
    }
  },
  "/userfavorite/paginated/{usuarioId}/{actionTable}": {
    get: {
      params: {
        usuarioId: number;
        actionTable: string;
        EntityKey: string | undefined;
        Search: string | undefined;
        CreatedFrom: string | undefined;
        CreatedTo: string | undefined;
        OrderBy: string | undefined;
        Include: string | undefined;
        page: number | undefined;
        pageSize: number | undefined;
        Filters: Record<string, string> | undefined;
        SourceFilters: any[] | undefined;
        Target: string | undefined;
        OnlyActives: boolean | undefined;
        GetIsHistory: boolean | undefined;
      },
      requestBody: null,
      result: UserFavoriteResponsePaginatedResponse
    }
  },
  "/favorite": {
    post: {
      params: {

      },
      requestBody: Create,
      result: null
    }
  },
  "/unfavorite": {
    put: {
      params: {

      },
      requestBody: Update,
      result: null
    }
  },
  "/admin/catalogs/Feature/paginated": {
    get: {
      params: {
        EntityKey: string | undefined;
        Search: string | undefined;
        CreatedFrom: string | undefined;
        CreatedTo: string | undefined;
        OrderBy: string | undefined;
        Include: string | undefined;
        page: number | undefined;
        pageSize: number | undefined;
        Filters: Record<string, string> | undefined;
        SourceFilters: any[] | undefined;
        Target: string | undefined;
        OnlyActives: boolean | undefined;
        GetIsHistory: boolean | undefined;
      },
      requestBody: null,
      result: FeatureResponsePaginatedResponse
    }
  },
  "/admin/catalogs/Feature/url/{url}": {
    get: {
      params: {
        url: string;
      },
      requestBody: null,
      result: FeatureResponseSharedApiResponse
    }
  },
  "/admin/catalogs/Feature/{id}": {
    get: {
      params: {
        id: number;
      },
      requestBody: null,
      result: FeatureResponseSharedApiResponse
    },
    put: {
      params: {
        id: number;
      },
      requestBody: FeatureRequest,
      result: FeatureResponseSharedApiResponse
    },
    delete: {
      params: {
        id: number;
      },
      requestBody: null,
      result: null
    }
  },
  "/admin/catalogs/Feature": {
    post: {
      params: {

      },
      requestBody: FeatureRequest,
      result: null
    }
  },
  "/admin/dynamic/filters/app": {
    post: {
      params: {

      },
      requestBody: FilterRequest,
      result: FilterResponse[]
    }
  },
  "/Forms/contact": {
    post: {
      params: {

      },
      requestBody: ContactDTO,
      result: null
    }
  },
  "/Forms/prelaunch": {
    post: {
      params: {

      },
      requestBody: User,
      result: null
    }
  },
  "/Forms/work": {
    post: {
      params: {

      },
      requestBody: ContactDTO,
      result: null
    }
  },
  "/Forms/newsletter": {
    post: {
      params: {

      },
      requestBody: ContactDTO,
      result: null
    }
  },
  "/admin/catalogs/fornecedor/paginated": {
    get: {
      params: {
        EntityKey: string | undefined;
        Search: string | undefined;
        CreatedFrom: string | undefined;
        CreatedTo: string | undefined;
        OrderBy: string | undefined;
        Include: string | undefined;
        page: number | undefined;
        pageSize: number | undefined;
        Filters: Record<string, string> | undefined;
        SourceFilters: any[] | undefined;
        Target: string | undefined;
        OnlyActives: boolean | undefined;
        GetIsHistory: boolean | undefined;
      },
      requestBody: null,
      result: FornecedorResponsePaginatedResponse
    }
  },
  "/admin/catalogs/fornecedor/url/{url}": {
    get: {
      params: {
        url: string;
      },
      requestBody: null,
      result: FornecedorResponseSharedApiResponse
    }
  },
  "/admin/catalogs/fornecedor/{id}": {
    get: {
      params: {
        id: number;
      },
      requestBody: null,
      result: FornecedorResponseSharedApiResponse
    },
    put: {
      params: {
        id: number;
      },
      requestBody: FornecedorRequest,
      result: FornecedorResponseSharedApiResponse
    },
    delete: {
      params: {
        id: number;
      },
      requestBody: null,
      result: null
    }
  },
  "/admin/catalogs/fornecedor": {
    post: {
      params: {

      },
      requestBody: FornecedorRequest,
      result: null
    }
  },
  "/forum/paginated": {
    get: {
      params: {
        EntityKey: string | undefined;
        Search: string | undefined;
        CreatedFrom: string | undefined;
        CreatedTo: string | undefined;
        OrderBy: string | undefined;
        Include: string | undefined;
        page: number | undefined;
        pageSize: number | undefined;
        Filters: Record<string, string> | undefined;
        SourceFilters: any[] | undefined;
        Target: string | undefined;
        OnlyActives: boolean | undefined;
        GetIsHistory: boolean | undefined;
      },
      requestBody: null,
      result: ForumResponsePaginatedResponse
    }
  },
  "/forum/{id}": {
    get: {
      params: {
        id: number;
      },
      requestBody: null,
      result: ForumResponse
    },
    put: {
      params: {
        id: number;
      },
      requestBody: ForumRequest,
      result: ForumResponse
    },
    delete: {
      params: {
        id: number;
      },
      requestBody: null,
      result: null
    }
  },
  "/forum/by-url/{url}": {
    get: {
      params: {
        url: string;
      },
      requestBody: null,
      result: ForumResponse
    }
  },
  "/forum": {
    post: {
      params: {

      },
      requestBody: ForumRequest,
      result: null
    }
  },
  "/api/GoogleAuth/google": {
    post: {
      params: {

      },
      requestBody: GoogleLoginRequest,
      result: null
    }
  },
  "/admin/host/hostproject/paginated": {
    get: {
      params: {
        EntityKey: string | undefined;
        Search: string | undefined;
        CreatedFrom: string | undefined;
        CreatedTo: string | undefined;
        OrderBy: string | undefined;
        Include: string | undefined;
        page: number | undefined;
        pageSize: number | undefined;
        Filters: Record<string, string> | undefined;
        SourceFilters: any[] | undefined;
        Target: string | undefined;
        OnlyActives: boolean | undefined;
        GetIsHistory: boolean | undefined;
      },
      requestBody: null,
      result: HostProjectResponsePaginatedResponse
    }
  },
  "/admin/host/hostproject/{id}": {
    get: {
      params: {
        id: number;
      },
      requestBody: null,
      result: HostProjectResponseSharedApiResponse
    },
    put: {
      params: {
        id: number;
      },
      requestBody: HostProjectRequest,
      result: HostProjectResponseSharedApiResponse
    },
    delete: {
      params: {
        id: number;
      },
      requestBody: null,
      result: null
    }
  },
  "/admin/host/hostproject": {
    post: {
      params: {

      },
      requestBody: HostProjectRequest,
      result: null
    }
  },
  "/admin/host/HostServer/paginated": {
    get: {
      params: {
        EntityKey: string | undefined;
        Search: string | undefined;
        CreatedFrom: string | undefined;
        CreatedTo: string | undefined;
        OrderBy: string | undefined;
        Include: string | undefined;
        page: number | undefined;
        pageSize: number | undefined;
        Filters: Record<string, string> | undefined;
        SourceFilters: any[] | undefined;
        Target: string | undefined;
        OnlyActives: boolean | undefined;
        GetIsHistory: boolean | undefined;
      },
      requestBody: null,
      result: HostServerResponsePaginatedResponse
    }
  },
  "/admin/host/HostServer/{id}": {
    get: {
      params: {
        id: number;
      },
      requestBody: null,
      result: HostServerResponseSharedApiResponse
    },
    put: {
      params: {
        id: number;
      },
      requestBody: HostServerRequest,
      result: HostServerResponseSharedApiResponse
    },
    delete: {
      params: {
        id: number;
      },
      requestBody: null,
      result: null
    }
  },
  "/admin/host/HostServer": {
    post: {
      params: {

      },
      requestBody: HostServerRequest,
      result: null
    }
  },
  "/api/infraction-users": {
    get: {
      params: {
        UserId: number | undefined;
        InfractionId: number | undefined;
        EntityKey: string | undefined;
        Search: string | undefined;
        CreatedFrom: string | undefined;
        CreatedTo: string | undefined;
        OrderBy: string | undefined;
        Include: string | undefined;
        page: number | undefined;
        pageSize: number | undefined;
        Filters: Record<string, string> | undefined;
        SourceFilters: any[] | undefined;
        Target: string | undefined;
        OnlyActives: boolean | undefined;
        GetIsHistory: boolean | undefined;
      },
      requestBody: null,
      result: InfractionUserResponsePaginatedResponse
    },
    post: {
      params: {

      },
      requestBody: InfractionUserCreateOrUpdateRequest,
      result: null
    }
  },
  "/api/infraction-users/{id}": {
    get: {
      params: {
        id: number;
      },
      requestBody: null,
      result: InfractionUserResponseApiResponse
    },
    delete: {
      params: {
        id: number;
      },
      requestBody: null,
      result: StringApiResponse
    }
  },
  "/api/infraction-users/me": {
    get: {
      params: {

      },
      requestBody: null,
      result: InfractionUserResponseListApiResponse
    }
  },
  "/api/infraction-users/me/total": {
    get: {
      params: {

      },
      requestBody: null,
      result: Int32ApiResponse
    }
  },
  "/api/infraction-users/total": {
    get: {
      params: {
        StartDate: string | undefined;
        EndDate: string | undefined;
        EntityKey: string | undefined;
        Search: string | undefined;
        CreatedFrom: string | undefined;
        CreatedTo: string | undefined;
        OrderBy: string | undefined;
        Include: string | undefined;
        page: number | undefined;
        pageSize: number | undefined;
        Filters: Record<string, string> | undefined;
        SourceFilters: any[] | undefined;
        Target: string | undefined;
        OnlyActives: boolean | undefined;
        GetIsHistory: boolean | undefined;
      },
      requestBody: null,
      result: InfractionTotalResponsePaginatedResponse
    }
  },
  "/utils/instagram/posts": {
    get: {
      params: {
        max: number | undefined;
      },
      requestBody: null,
      result: null
    }
  },
  "/api/Instagram/latest-posts": {
    get: {
      params: {
        accessToken: string | undefined;
        limit: number | undefined;
      },
      requestBody: null,
      result: null
    }
  },
  "/api/Instagram/test-connection": {
    get: {
      params: {
        accessToken: string | undefined;
      },
      requestBody: null,
      result: null
    }
  },
  "/features/interaction/config/{sourceTable}/{entityKey}": {
    get: {
      params: {
        sourceTable: string;
        entityKey: string;
      },
      requestBody: null,
      result: InteractionConfigResponseSharedApiResponse
    }
  },
  "/features/interaction/list/{sourceTable}/{sourceGUID}": {
    get: {
      params: {
        sourceTable: string;
        sourceGUID: string;
      },
      requestBody: null,
      result: InteractionDetailResponseSharedApiResponse
    }
  },
  "/features/interaction/list/all/{sourceTable}/{sourceGUID}": {
    get: {
      params: {
        sourceTable: string;
        sourceGUID: string;
      },
      requestBody: null,
      result: InteractionDetailResponseSharedApiResponse
    }
  },
  "/features/interaction/business/list": {
    get: {
      params: {
        businessId: number | undefined;
        EntityKey: string | undefined;
        Search: string | undefined;
        CreatedFrom: string | undefined;
        CreatedTo: string | undefined;
        OrderBy: string | undefined;
        Include: string | undefined;
        page: number | undefined;
        pageSize: number | undefined;
        Filters: Record<string, string> | undefined;
        SourceFilters: any[] | undefined;
        Target: string | undefined;
        OnlyActives: boolean | undefined;
        GetIsHistory: boolean | undefined;
      },
      requestBody: null,
      result: InteractionBusinessDtoSharedApiResponse
    }
  },
  "/features/interaction/business/header": {
    get: {
      params: {

      },
      requestBody: null,
      result: InteractionHeaderDtoSharedApiResponse
    }
  },
  "/features/interaction/send": {
    post: {
      params: {

      },
      requestBody: InteractionItemRequest,
      result: null
    }
  },
  "/features/interaction/reaction": {
    post: {
      params: {

      },
      requestBody: InteractionReactionRequest,
      result: StringApiResponse
    }
  },
  "/admin/features/interaction/paginated": {
    get: {
      params: {
        SourceTable: string | undefined;
        SourceId: number | undefined;
        Status: string | undefined;
        EntityKey: string | undefined;
        Search: string | undefined;
        CreatedFrom: string | undefined;
        CreatedTo: string | undefined;
        OrderBy: string | undefined;
        Include: string | undefined;
        page: number | undefined;
        pageSize: number | undefined;
        Filters: Record<string, string> | undefined;
        SourceFilters: any[] | undefined;
        Target: string | undefined;
        OnlyActives: boolean | undefined;
        GetIsHistory: boolean | undefined;
      },
      requestBody: null,
      result: InteractionItemResponsePaginatedResponse
    }
  },
  "/admin/features/interaction/{id}": {
    get: {
      params: {
        id: number;
      },
      requestBody: null,
      result: InteractionItemResponseApiResponse
    },
    delete: {
      params: {
        id: number;
      },
      requestBody: null,
      result: null
    }
  },
  "/admin/features/interaction/{id}/approve": {
    put: {
      params: {
        id: number;
      },
      requestBody: null,
      result: StringApiResponse
    }
  },
  "/admin/features/interaction/{id}/reject": {
    put: {
      params: {
        id: number;
      },
      requestBody: null,
      result: StringApiResponse
    }
  },
  "/admin/features/interactionconfig/paginated": {
    get: {
      params: {
        SourceTable: string | undefined;
        EntityKey: string | undefined;
        Search: string | undefined;
        CreatedFrom: string | undefined;
        CreatedTo: string | undefined;
        OrderBy: string | undefined;
        Include: string | undefined;
        page: number | undefined;
        pageSize: number | undefined;
        Filters: Record<string, string> | undefined;
        SourceFilters: any[] | undefined;
        Target: string | undefined;
        OnlyActives: boolean | undefined;
        GetIsHistory: boolean | undefined;
      },
      requestBody: null,
      result: InteractionConfigResponsePaginatedResponse
    }
  },
  "/admin/features/interactionconfig/{id}": {
    get: {
      params: {
        id: number;
      },
      requestBody: null,
      result: InteractionConfigResponseSharedApiResponse
    },
    put: {
      params: {
        id: number;
      },
      requestBody: InteractionConfigRequest,
      result: InteractionConfigResponseSharedApiResponse
    },
    delete: {
      params: {
        id: number;
      },
      requestBody: null,
      result: null
    }
  },
  "/admin/features/interactionconfig": {
    post: {
      params: {

      },
      requestBody: InteractionConfigRequest,
      result: null
    }
  },
  "/admin/features/interactionreaction": {
    post: {
      params: {

      },
      requestBody: InteractionReactionRequest,
      result: null
    }
  },
  "/admin/features/interactionreaction/{id}": {
    get: {
      params: {
        id: number;
      },
      requestBody: null,
      result: InteractionReactionResponseApiResponse
    }
  },
  "/admin/features/jobopportunities/JobOpportunity/paginated": {
    get: {
      params: {
        EntityKey: string | undefined;
        Search: string | undefined;
        CreatedFrom: string | undefined;
        CreatedTo: string | undefined;
        OrderBy: string | undefined;
        Include: string | undefined;
        page: number | undefined;
        pageSize: number | undefined;
        Filters: Record<string, string> | undefined;
        SourceFilters: any[] | undefined;
        Target: string | undefined;
        OnlyActives: boolean | undefined;
        GetIsHistory: boolean | undefined;
      },
      requestBody: null,
      result: JobOpportunityResponsePaginatedResponse
    }
  },
  "/admin/features/jobopportunities/JobOpportunity/paginated-by-user": {
    get: {
      params: {
        SetorIds: number[] | undefined;
        CargosIds: number[] | undefined;
        LojasIds: number[] | undefined;
        EntityKey: string | undefined;
        Search: string | undefined;
        CreatedFrom: string | undefined;
        CreatedTo: string | undefined;
        OrderBy: string | undefined;
        Include: string | undefined;
        page: number | undefined;
        pageSize: number | undefined;
        Filters: Record<string, string> | undefined;
        SourceFilters: any[] | undefined;
        Target: string | undefined;
        OnlyActives: boolean | undefined;
        GetIsHistory: boolean | undefined;
      },
      requestBody: null,
      result: JobOpportunityResponsePaginatedResponse
    }
  },
  "/admin/features/jobopportunities/JobOpportunity/url/{url}": {
    get: {
      params: {
        url: string;
      },
      requestBody: null,
      result: JobOpportunityResponseSharedApiResponse
    }
  },
  "/admin/features/jobopportunities/JobOpportunity/{id}": {
    get: {
      params: {
        id: number;
      },
      requestBody: null,
      result: JobOpportunityResponseSharedApiResponse
    },
    put: {
      params: {
        id: number;
      },
      requestBody: JobOpportunityRequest,
      result: JobOpportunityResponseSharedApiResponse
    },
    delete: {
      params: {
        id: number;
      },
      requestBody: null,
      result: null
    }
  },
  "/admin/features/jobopportunities/JobOpportunity": {
    post: {
      params: {

      },
      requestBody: JobOpportunityRequest,
      result: null
    }
  },
  "/admin/features/jobopportunities/JobOpportunityXCandidato/paginated": {
    get: {
      params: {
        EntityKey: string | undefined;
        Search: string | undefined;
        CreatedFrom: string | undefined;
        CreatedTo: string | undefined;
        OrderBy: string | undefined;
        Include: string | undefined;
        page: number | undefined;
        pageSize: number | undefined;
        Filters: Record<string, string> | undefined;
        SourceFilters: any[] | undefined;
        Target: string | undefined;
        OnlyActives: boolean | undefined;
        GetIsHistory: boolean | undefined;
      },
      requestBody: null,
      result: SelectionProcessResponsePaginatedResponse
    }
  },
  "/admin/features/jobopportunities/JobOpportunityXCandidato/paginated-by-user": {
    get: {
      params: {
        SetorIds: number[] | undefined;
        CargosIds: number[] | undefined;
        LojasIds: number[] | undefined;
        JobId: number | undefined;
        EntityKey: string | undefined;
        Search: string | undefined;
        CreatedFrom: string | undefined;
        CreatedTo: string | undefined;
        OrderBy: string | undefined;
        Include: string | undefined;
        page: number | undefined;
        pageSize: number | undefined;
        Filters: Record<string, string> | undefined;
        SourceFilters: any[] | undefined;
        Target: string | undefined;
        OnlyActives: boolean | undefined;
        GetIsHistory: boolean | undefined;
      },
      requestBody: null,
      result: SelectionProcessResponsePaginatedResponse
    }
  },
  "/admin/features/jobopportunities/JobOpportunityXCandidato/url/{url}": {
    get: {
      params: {
        url: string;
      },
      requestBody: null,
      result: SelectionProcessResponseSharedApiResponse
    }
  },
  "/admin/features/jobopportunities/JobOpportunityXCandidato/{id}": {
    get: {
      params: {
        id: number;
      },
      requestBody: null,
      result: SelectionProcessResponseSharedApiResponse
    },
    put: {
      params: {
        id: number;
      },
      requestBody: SelectionProcessRequest,
      result: SelectionProcessResponseSharedApiResponse
    },
    delete: {
      params: {
        id: number;
      },
      requestBody: null,
      result: null
    }
  },
  "/admin/features/jobopportunities/JobOpportunityXCandidato": {
    post: {
      params: {

      },
      requestBody: SelectionProcessRequest,
      result: null
    }
  },
  "/Language": {
    get: {
      params: {

      },
      requestBody: null,
      result: null
    }
  },
  "/Language/word": {
    get: {
      params: {

      },
      requestBody: null,
      result: null
    }
  },
  "/education/lesson/paginated": {
    get: {
      params: {
        EntityKey: string | undefined;
        Search: string | undefined;
        CreatedFrom: string | undefined;
        CreatedTo: string | undefined;
        OrderBy: string | undefined;
        Include: string | undefined;
        page: number | undefined;
        pageSize: number | undefined;
        Filters: Record<string, string> | undefined;
        SourceFilters: any[] | undefined;
        Target: string | undefined;
        OnlyActives: boolean | undefined;
        GetIsHistory: boolean | undefined;
      },
      requestBody: null,
      result: LessonResponsePaginatedResponse
    }
  },
  "/education/lesson/short-paginated": {
    get: {
      params: {
        EntityKey: string | undefined;
        Search: string | undefined;
        CreatedFrom: string | undefined;
        CreatedTo: string | undefined;
        OrderBy: string | undefined;
        Include: string | undefined;
        page: number | undefined;
        pageSize: number | undefined;
        Filters: Record<string, string> | undefined;
        SourceFilters: any[] | undefined;
        Target: string | undefined;
        OnlyActives: boolean | undefined;
        GetIsHistory: boolean | undefined;
      },
      requestBody: null,
      result: LessonShortResponsePaginatedResponse
    }
  },
  "/education/lesson/url/{url}": {
    get: {
      params: {
        url: string;
      },
      requestBody: null,
      result: LessonResponseSharedApiResponse
    }
  },
  "/education/lesson/{guid}": {
    get: {
      params: {
        guid: string;
      },
      requestBody: null,
      result: LessonResponseSharedApiResponse
    }
  },
  "/education/lesson/id/{id}": {
    get: {
      params: {
        id: number;
      },
      requestBody: null,
      result: LessonResponseSharedApiResponse
    }
  },
  "/education/lesson": {
    post: {
      params: {

      },
      requestBody: LessonRequest,
      result: null
    }
  },
  "/education/lesson/{id}": {
    put: {
      params: {
        id: number;
      },
      requestBody: LessonRequest,
      result: LessonResponseSharedApiResponse
    },
    delete: {
      params: {
        id: number;
      },
      requestBody: null,
      result: null
    }
  },
  "/education/lesson/getByModuleId/{moduleId}": {
    get: {
      params: {
        moduleId: number;
        courseGuid: string | undefined;
      },
      requestBody: null,
      result: LessonResponseListSharedApiResponse
    }
  },
  "/education/lesson/user-lesson": {
    post: {
      params: {

      },
      requestBody: UserLessonSiteRequest,
      result: UserLessonResponseSharedApiResponse
    }
  },
  "/admin/catalogs/loja/paginated": {
    get: {
      params: {
        EntityKey: string | undefined;
        Search: string | undefined;
        CreatedFrom: string | undefined;
        CreatedTo: string | undefined;
        OrderBy: string | undefined;
        Include: string | undefined;
        page: number | undefined;
        pageSize: number | undefined;
        Filters: Record<string, string> | undefined;
        SourceFilters: any[] | undefined;
        Target: string | undefined;
        OnlyActives: boolean | undefined;
        GetIsHistory: boolean | undefined;
      },
      requestBody: null,
      result: LojaResponsePaginatedResponse
    }
  },
  "/admin/catalogs/loja/paginated-by-user": {
    get: {
      params: {
        Ids: number[] | undefined;
        EntityKey: string | undefined;
        Search: string | undefined;
        CreatedFrom: string | undefined;
        CreatedTo: string | undefined;
        OrderBy: string | undefined;
        Include: string | undefined;
        page: number | undefined;
        pageSize: number | undefined;
        Filters: Record<string, string> | undefined;
        SourceFilters: any[] | undefined;
        Target: string | undefined;
        OnlyActives: boolean | undefined;
        GetIsHistory: boolean | undefined;
      },
      requestBody: null,
      result: SetorResponsePaginatedResponse
    }
  },
  "/admin/catalogs/loja/url/{url}": {
    get: {
      params: {
        url: string;
      },
      requestBody: null,
      result: LojaResponseSharedApiResponse
    }
  },
  "/admin/catalogs/loja/{id}": {
    get: {
      params: {
        id: number;
      },
      requestBody: null,
      result: LojaResponseSharedApiResponse
    },
    put: {
      params: {
        id: number;
      },
      requestBody: LojaRequest,
      result: LojaResponseSharedApiResponse
    },
    delete: {
      params: {
        id: number;
      },
      requestBody: null,
      result: null
    }
  },
  "/admin/catalogs/loja": {
    post: {
      params: {

      },
      requestBody: LojaRequest,
      result: null
    }
  },
  "/admin/catalogs/marca/paginated": {
    get: {
      params: {
        EntityKey: string | undefined;
        Search: string | undefined;
        CreatedFrom: string | undefined;
        CreatedTo: string | undefined;
        OrderBy: string | undefined;
        Include: string | undefined;
        page: number | undefined;
        pageSize: number | undefined;
        Filters: Record<string, string> | undefined;
        SourceFilters: any[] | undefined;
        Target: string | undefined;
        OnlyActives: boolean | undefined;
        GetIsHistory: boolean | undefined;
      },
      requestBody: null,
      result: MarcaResponsePaginatedResponse
    }
  },
  "/admin/catalogs/marca/url/{url}": {
    get: {
      params: {
        url: string;
      },
      requestBody: null,
      result: MarcaResponseSharedApiResponse
    }
  },
  "/admin/catalogs/marca/{id}": {
    get: {
      params: {
        id: number;
      },
      requestBody: null,
      result: MarcaResponseSharedApiResponse
    },
    put: {
      params: {
        id: number;
      },
      requestBody: MarcaRequest,
      result: MarcaResponseSharedApiResponse
    },
    delete: {
      params: {
        id: number;
      },
      requestBody: null,
      result: null
    }
  },
  "/admin/catalogs/marca": {
    post: {
      params: {

      },
      requestBody: MarcaRequest,
      result: null
    }
  },
  "/Metadata/open": {
    post: {
      params: {

      },
      requestBody: null,
      result: null
    }
  },
  "/Metadata": {
    post: {
      params: {

      },
      requestBody: null,
      result: null
    }
  },
  "/Metadata/{id}": {
    delete: {
      params: {
        id: string;
      },
      requestBody: null,
      result: null
    }
  },
  "/Metadata/relation-paginated": {
    get: {
      params: {
        ActionTable: string | undefined;
        TableSourceId: number | undefined;
        EntityKey: string | undefined;
        Search: string | undefined;
        CreatedFrom: string | undefined;
        CreatedTo: string | undefined;
        OrderBy: string | undefined;
        Include: string | undefined;
        page: number | undefined;
        pageSize: number | undefined;
        Filters: Record<string, string> | undefined;
        SourceFilters: any[] | undefined;
        Target: string | undefined;
        OnlyActives: boolean | undefined;
        GetIsHistory: boolean | undefined;
      },
      requestBody: null,
      result: MetadataRelationResponsePaginatedResponse
    }
  },
  "/education/module-lesson/paginated": {
    get: {
      params: {
        EntityKey: string | undefined;
        Search: string | undefined;
        CreatedFrom: string | undefined;
        CreatedTo: string | undefined;
        OrderBy: string | undefined;
        Include: string | undefined;
        page: number | undefined;
        pageSize: number | undefined;
        Filters: Record<string, string> | undefined;
        SourceFilters: any[] | undefined;
        Target: string | undefined;
        OnlyActives: boolean | undefined;
        GetIsHistory: boolean | undefined;
      },
      requestBody: null,
      result: ModuleLessonResponsePaginatedResponse
    }
  },
  "/education/module-lesson/{id}": {
    get: {
      params: {
        id: number;
      },
      requestBody: null,
      result: ModuleLessonResponseSharedApiResponse
    },
    put: {
      params: {
        id: number;
      },
      requestBody: ModuleLessonRequest,
      result: ModuleLessonResponseSharedApiResponse
    },
    delete: {
      params: {
        id: number;
      },
      requestBody: null,
      result: null
    }
  },
  "/education/module-lesson": {
    post: {
      params: {

      },
      requestBody: ModuleLessonRequest,
      result: null
    }
  },
  "/education/module/paginated": {
    get: {
      params: {
        EntityKey: string | undefined;
        Search: string | undefined;
        CreatedFrom: string | undefined;
        CreatedTo: string | undefined;
        OrderBy: string | undefined;
        Include: string | undefined;
        page: number | undefined;
        pageSize: number | undefined;
        Filters: Record<string, string> | undefined;
        SourceFilters: any[] | undefined;
        Target: string | undefined;
        OnlyActives: boolean | undefined;
        GetIsHistory: boolean | undefined;
      },
      requestBody: null,
      result: ModuleResponsePaginatedResponse
    }
  },
  "/education/module/short-paginated": {
    get: {
      params: {
        EntityKey: string | undefined;
        Search: string | undefined;
        CreatedFrom: string | undefined;
        CreatedTo: string | undefined;
        OrderBy: string | undefined;
        Include: string | undefined;
        page: number | undefined;
        pageSize: number | undefined;
        Filters: Record<string, string> | undefined;
        SourceFilters: any[] | undefined;
        Target: string | undefined;
        OnlyActives: boolean | undefined;
        GetIsHistory: boolean | undefined;
      },
      requestBody: null,
      result: ModuleShortResponsePaginatedResponse
    }
  },
  "/education/module/url/{url}": {
    get: {
      params: {
        url: string;
      },
      requestBody: null,
      result: ModuleResponseSharedApiResponse
    }
  },
  "/education/module/by-id/{id}": {
    get: {
      params: {
        id: number;
      },
      requestBody: null,
      result: ModuleResponseSharedApiResponse
    }
  },
  "/education/module/{guid}": {
    get: {
      params: {
        guid: string;
      },
      requestBody: null,
      result: ModuleResponseSharedApiResponse
    }
  },
  "/education/module": {
    post: {
      params: {

      },
      requestBody: ModuleRequest,
      result: null
    }
  },
  "/education/module/{id}": {
    put: {
      params: {
        id: number;
      },
      requestBody: ModuleRequest,
      result: ModuleResponseSharedApiResponse
    },
    delete: {
      params: {
        id: number;
      },
      requestBody: null,
      result: null
    }
  },
  "/admin/contents/noticia/paginated": {
    get: {
      params: {
        EntityKey: string | undefined;
        Search: string | undefined;
        CreatedFrom: string | undefined;
        CreatedTo: string | undefined;
        OrderBy: string | undefined;
        Include: string | undefined;
        page: number | undefined;
        pageSize: number | undefined;
        Filters: Record<string, string> | undefined;
        SourceFilters: any[] | undefined;
        Target: string | undefined;
        OnlyActives: boolean | undefined;
        GetIsHistory: boolean | undefined;
      },
      requestBody: null,
      result: NoticiaResponsePaginatedResponse
    }
  },
  "/admin/contents/noticia/url/{url}": {
    get: {
      params: {
        url: string;
      },
      requestBody: null,
      result: NoticiaResponseSharedApiResponse
    }
  },
  "/admin/contents/noticia/{id}": {
    get: {
      params: {
        id: number;
      },
      requestBody: null,
      result: NoticiaResponseSharedApiResponse
    },
    put: {
      params: {
        id: number;
      },
      requestBody: NoticiaRequest,
      result: NoticiaResponseSharedApiResponse
    },
    delete: {
      params: {
        id: number;
      },
      requestBody: null,
      result: null
    }
  },
  "/admin/contents/noticia": {
    post: {
      params: {

      },
      requestBody: NoticiaRequest,
      result: null
    }
  },
  "/admin/catalogs/objeto/paginated": {
    get: {
      params: {
        EntityKey: string | undefined;
        Search: string | undefined;
        CreatedFrom: string | undefined;
        CreatedTo: string | undefined;
        OrderBy: string | undefined;
        Include: string | undefined;
        page: number | undefined;
        pageSize: number | undefined;
        Filters: Record<string, string> | undefined;
        SourceFilters: any[] | undefined;
        Target: string | undefined;
        OnlyActives: boolean | undefined;
        GetIsHistory: boolean | undefined;
      },
      requestBody: null,
      result: ObjetoResponsePaginatedResponse
    }
  },
  "/admin/catalogs/objeto/url/{url}": {
    get: {
      params: {
        url: string;
      },
      requestBody: null,
      result: ObjetoResponseSharedApiResponse
    }
  },
  "/admin/catalogs/objeto/{id}": {
    get: {
      params: {
        id: number;
      },
      requestBody: null,
      result: ObjetoResponseSharedApiResponse
    },
    put: {
      params: {
        id: number;
      },
      requestBody: ObjetoRequest,
      result: ObjetoResponseSharedApiResponse
    },
    delete: {
      params: {
        id: number;
      },
      requestBody: null,
      result: null
    }
  },
  "/admin/catalogs/objeto": {
    post: {
      params: {

      },
      requestBody: ObjetoRequest,
      result: null
    }
  },
  "/billing/order/cart/checkout": {
    post: {
      params: {

      },
      requestBody: OrderByCartCheckoutRequest,
      result: CheckoutResponseResultDto
    }
  },
  "/billing/order/paginated": {
    get: {
      params: {
        UserId: number | undefined;
        EntityKey: string | undefined;
        Search: string | undefined;
        CreatedFrom: string | undefined;
        CreatedTo: string | undefined;
        OrderBy: string | undefined;
        Include: string | undefined;
        page: number | undefined;
        pageSize: number | undefined;
        Filters: Record<string, string> | undefined;
        SourceFilters: any[] | undefined;
        Target: string | undefined;
        OnlyActives: boolean | undefined;
        GetIsHistory: boolean | undefined;
      },
      requestBody: null,
      result: OrderResponsePaginatedResponse
    }
  },
  "/billing/order/me": {
    get: {
      params: {

      },
      requestBody: null,
      result: OrderResponsePaginatedResponse
    }
  },
  "/billing/order/sales/me": {
    get: {
      params: {
        Status: number | undefined;
        ProductId: number | undefined;
        CreatedAt: string | undefined;
        Search: string | undefined;
        EntityKey: string | undefined;
        CreatedFrom: string | undefined;
        CreatedTo: string | undefined;
        OrderBy: string | undefined;
        Include: string | undefined;
        page: number | undefined;
        pageSize: number | undefined;
        Filters: Record<string, string> | undefined;
        SourceFilters: any[] | undefined;
        Target: string | undefined;
        OnlyActives: boolean | undefined;
        GetIsHistory: boolean | undefined;
      },
      requestBody: null,
      result: SaleResponsePaginatedResponse
    }
  },
  "/billing/order/sales/{id}/details": {
    get: {
      params: {
        id: number;
      },
      requestBody: null,
      result: SaleDetailResponse
    }
  },
  "/billing/order/{id}": {
    get: {
      params: {
        id: number;
      },
      requestBody: null,
      result: OrderResponsePaginatedResponse
    }
  },
  "/billing/order/by-directory": {
    get: {
      params: {
        directoryId: number | undefined;
        date: string | undefined;
      },
      requestBody: null,
      result: OrderResumeDto[]
    }
  },
  "/billing/order/directory-calendar/{yearMonth}": {
    get: {
      params: {
        yearMonth: string;
        directoryId: number | undefined;
      },
      requestBody: null,
      result: null
    }
  },
  "/billing/order/directory/dashboard": {
    get: {
      params: {

      },
      requestBody: null,
      result: DashboardSummaryResponse
    }
  },
  "/billing/order/directory/{directoryId}/billing-summary": {
    get: {
      params: {
        directoryId: number;
        periodType: string | undefined;
      },
      requestBody: null,
      result: BillingSummaryResponse
    }
  },
  "/billing/order/order/cancel": {
    delete: {
      params: {
        paymentId: string | undefined;
      },
      requestBody: null,
      result: null
    }
  },
  "/billing/order/order/refund": {
    delete: {
      params: {
        paymentId: string | undefined;
      },
      requestBody: null,
      result: null
    }
  },
  "/billing/order/preview/installment-fee": {
    get: {
      params: {
        productGuid: string | undefined;
        installmentCount: number | undefined;
        quantity: number | undefined;
      },
      requestBody: null,
      result: InstallmentFeePreviewResponse
    }
  },
  "/billing/order/preview/installment-fee-by-value": {
    get: {
      params: {
        cartGuid: string | undefined;
        installmentCount: number | undefined;
        isPix: boolean | undefined;
      },
      requestBody: null,
      result: InstallmentFeePreviewResponse
    }
  },
  "/billing/order/payment-config": {
    get: {
      params: {
        cartGuid: string | undefined;
        installmentCount: number | undefined;
        isPix: boolean | undefined;
        couponCode: string | undefined;
        subPlanId: number | undefined;
      },
      requestBody: null,
      result: PaymentConfigInfoResponseResultPatternDto
    }
  },
  "/Pages/{url}": {
    get: {
      params: {
        url: string;
      },
      requestBody: null,
      result: PageDTO
    }
  },
  "/admin/system/pages/GetEntities": {
    get: {
      params: {

      },
      requestBody: null,
      result: null
    }
  },
  "/admin/system/pages/paginated": {
    get: {
      params: {
        EntityKey: string | undefined;
        Search: string | undefined;
        CreatedFrom: string | undefined;
        CreatedTo: string | undefined;
        OrderBy: string | undefined;
        Include: string | undefined;
        page: number | undefined;
        pageSize: number | undefined;
        Filters: Record<string, string> | undefined;
        SourceFilters: any[] | undefined;
        Target: string | undefined;
        OnlyActives: boolean | undefined;
        GetIsHistory: boolean | undefined;
      },
      requestBody: null,
      result: PageResponsePaginatedResponse
    }
  },
  "/admin/system/pages/{id}": {
    get: {
      params: {
        id: number;
      },
      requestBody: null,
      result: PageResponse
    },
    put: {
      params: {
        id: number;
      },
      requestBody: PageRequest,
      result: PageResponse
    },
    delete: {
      params: {
        id: number;
      },
      requestBody: null,
      result: null
    }
  },
  "/admin/system/pages/url-entityKey": {
    get: {
      params: {
        route: string | undefined;
        entityKey: string | undefined;
      },
      requestBody: null,
      result: PageResponse
    }
  },
  "/admin/system/pages": {
    post: {
      params: {

      },
      requestBody: PageRequest,
      result: null
    }
  },
  "/admin/contents/page/paginated": {
    get: {
      params: {
        EntityKey: string | undefined;
        Search: string | undefined;
        CreatedFrom: string | undefined;
        CreatedTo: string | undefined;
        OrderBy: string | undefined;
        Include: string | undefined;
        page: number | undefined;
        pageSize: number | undefined;
        Filters: Record<string, string> | undefined;
        SourceFilters: any[] | undefined;
        Target: string | undefined;
        OnlyActives: boolean | undefined;
        GetIsHistory: boolean | undefined;
      },
      requestBody: null,
      result: PaginaResponsePaginatedResponse
    }
  },
  "/admin/contents/page/url/{url}": {
    get: {
      params: {
        url: string;
      },
      requestBody: null,
      result: PaginaResponseSharedApiResponse
    }
  },
  "/admin/contents/page/{id}": {
    get: {
      params: {
        id: number;
      },
      requestBody: null,
      result: PaginaResponseSharedApiResponse
    },
    put: {
      params: {
        id: number;
      },
      requestBody: PaginaRequest,
      result: PaginaResponseSharedApiResponse
    },
    delete: {
      params: {
        id: number;
      },
      requestBody: null,
      result: null
    }
  },
  "/admin/contents/page": {
    post: {
      params: {

      },
      requestBody: PaginaRequest,
      result: null
    }
  },
  "/schedule/Participant/paginated": {
    get: {
      params: {
        EntityKey: string | undefined;
        Search: string | undefined;
        CreatedFrom: string | undefined;
        CreatedTo: string | undefined;
        OrderBy: string | undefined;
        Include: string | undefined;
        page: number | undefined;
        pageSize: number | undefined;
        Filters: Record<string, string> | undefined;
        SourceFilters: any[] | undefined;
        Target: string | undefined;
        OnlyActives: boolean | undefined;
        GetIsHistory: boolean | undefined;
      },
      requestBody: null,
      result: ParticipantResponsePaginatedResponse
    }
  },
  "/schedule/Participant/{id}": {
    get: {
      params: {
        id: number;
      },
      requestBody: null,
      result: ParticipantResponseSharedApiResponse
    },
    put: {
      params: {
        id: number;
      },
      requestBody: ParticipantRequest,
      result: ParticipantResponseSharedApiResponse
    },
    delete: {
      params: {
        id: number;
      },
      requestBody: null,
      result: null
    }
  },
  "/api/pdis": {
    get: {
      params: {
        Title: string | undefined;
        Description: string | undefined;
        Status: string | undefined;
        IncludeSketch: boolean | undefined;
        EntityKey: string | undefined;
        Search: string | undefined;
        CreatedFrom: string | undefined;
        CreatedTo: string | undefined;
        OrderBy: string | undefined;
        Include: string | undefined;
        page: number | undefined;
        pageSize: number | undefined;
        Filters: Record<string, string> | undefined;
        SourceFilters: any[] | undefined;
        Target: string | undefined;
        OnlyActives: boolean | undefined;
        GetIsHistory: boolean | undefined;
      },
      requestBody: null,
      result: PdiResponsePaginatedResponse
    },
    post: {
      params: {

      },
      requestBody: PdiCreateOrUpdateRequest,
      result: null
    }
  },
  "/api/pdis/{id}": {
    get: {
      params: {
        id: number;
      },
      requestBody: null,
      result: PdiResponseApiResponse
    },
    put: {
      params: {
        id: number;
      },
      requestBody: PdiCreateOrUpdateRequest,
      result: PdiResponseApiResponse
    },
    delete: {
      params: {
        id: number;
      },
      requestBody: null,
      result: StringApiResponse
    }
  },
  "/api/pdis/responder": {
    post: {
      params: {

      },
      requestBody: PdiSubmitResponseRequest,
      result: StringApiResponse
    }
  },
  "/api/pdis/{pdiId}/minha-resposta": {
    get: {
      params: {
        pdiId: number;
      },
      requestBody: null,
      result: PdiUserResponseDtoApiResponse
    }
  },
  "/api/pdis/{pdiId}/respostas": {
    get: {
      params: {
        pdiId: number;
      },
      requestBody: null,
      result: PdiUserDetailResponseDtoIEnumerableApiResponse
    }
  },
  "/api/pdis/{pdiId}/start": {
    post: {
      params: {
        pdiId: number;
      },
      requestBody: null,
      result: StringApiResponse
    }
  },
  "/admin/catalogs/Portfolio/paginated": {
    get: {
      params: {
        EntityKey: string | undefined;
        Search: string | undefined;
        CreatedFrom: string | undefined;
        CreatedTo: string | undefined;
        OrderBy: string | undefined;
        Include: string | undefined;
        page: number | undefined;
        pageSize: number | undefined;
        Filters: Record<string, string> | undefined;
        SourceFilters: any[] | undefined;
        Target: string | undefined;
        OnlyActives: boolean | undefined;
        GetIsHistory: boolean | undefined;
      },
      requestBody: null,
      result: PortfolioResponsePaginatedResponse
    }
  },
  "/admin/catalogs/Portfolio/url/{url}": {
    get: {
      params: {
        url: string;
      },
      requestBody: null,
      result: PortfolioResponseSharedApiResponse
    }
  },
  "/admin/catalogs/Portfolio/{id}": {
    get: {
      params: {
        id: number;
      },
      requestBody: null,
      result: PortfolioResponseSharedApiResponse
    },
    put: {
      params: {
        id: number;
      },
      requestBody: PortfolioRequest,
      result: PortfolioResponseSharedApiResponse
    },
    delete: {
      params: {
        id: number;
      },
      requestBody: null,
      result: null
    }
  },
  "/admin/catalogs/Portfolio": {
    post: {
      params: {

      },
      requestBody: PortfolioRequest,
      result: null
    }
  },
  "/admin/catalogs/produto/paginated": {
    get: {
      params: {
        EntityKey: string | undefined;
        Search: string | undefined;
        CreatedFrom: string | undefined;
        CreatedTo: string | undefined;
        OrderBy: string | undefined;
        Include: string | undefined;
        page: number | undefined;
        pageSize: number | undefined;
        Filters: Record<string, string> | undefined;
        SourceFilters: any[] | undefined;
        Target: string | undefined;
        OnlyActives: boolean | undefined;
        GetIsHistory: boolean | undefined;
      },
      requestBody: null,
      result: ProdutoResponsePaginatedResponse
    }
  },
  "/admin/catalogs/produto/{id}": {
    get: {
      params: {
        id: number;
      },
      requestBody: null,
      result: ProdutoResponseSharedApiResponse
    },
    put: {
      params: {
        id: number;
      },
      requestBody: ProdutoRequest,
      result: ProdutoResponseSharedApiResponse
    },
    delete: {
      params: {
        id: number;
      },
      requestBody: null,
      result: null
    }
  },
  "/admin/catalogs/produto": {
    post: {
      params: {

      },
      requestBody: ProdutoRequest,
      result: null
    }
  },
  "/api/quick-surveys": {
    get: {
      params: {
        Title: string | undefined;
        Indicator: string | undefined;
        OrderBy: string | undefined;
        EntityKey: string | undefined;
        Search: string | undefined;
        CreatedFrom: string | undefined;
        CreatedTo: string | undefined;
        Include: string | undefined;
        page: number | undefined;
        pageSize: number | undefined;
        Filters: Record<string, string> | undefined;
        SourceFilters: any[] | undefined;
        Target: string | undefined;
        OnlyActives: boolean | undefined;
        GetIsHistory: boolean | undefined;
      },
      requestBody: null,
      result: QuickSurveyResponsePaginatedResponse
    },
    post: {
      params: {

      },
      requestBody: QuickSurveyCreateOrUpdateRequest,
      result: null
    }
  },
  "/api/quick-surveys/{id}": {
    get: {
      params: {
        id: number;
      },
      requestBody: null,
      result: QuickSurveyResponseApiResponse
    },
    put: {
      params: {
        id: number;
      },
      requestBody: QuickSurveyCreateOrUpdateRequest,
      result: QuickSurveyResponseApiResponse
    },
    delete: {
      params: {
        id: number;
      },
      requestBody: null,
      result: StringApiResponse
    }
  },
  "/api/quick-surveys/{id}/send": {
    post: {
      params: {
        id: number;
      },
      requestBody: null,
      result: null
    }
  },
  "/api/quick-surveys/my-surveys/{id}/response": {
    post: {
      params: {
        id: number;
      },
      requestBody: QuickSurveyUserResponseRequest,
      result: null
    }
  },
  "/redirectapp": {
    get: {
      params: {
        token: string | undefined;
        pageRef: string | undefined;
      },
      requestBody: null,
      result: null
    }
  },
  "/admin/Roles/Role/paginated": {
    get: {
      params: {
        EntityKey: string | undefined;
        Search: string | undefined;
        CreatedFrom: string | undefined;
        CreatedTo: string | undefined;
        OrderBy: string | undefined;
        Include: string | undefined;
        page: number | undefined;
        pageSize: number | undefined;
        Filters: Record<string, string> | undefined;
        SourceFilters: any[] | undefined;
        Target: string | undefined;
        OnlyActives: boolean | undefined;
        GetIsHistory: boolean | undefined;
      },
      requestBody: null,
      result: RolesResponsePaginatedResponse
    }
  },
  "/admin/Roles/Role/{id}": {
    get: {
      params: {
        id: number;
      },
      requestBody: null,
      result: RolesResponseSharedApiResponse
    },
    put: {
      params: {
        id: number;
      },
      requestBody: RolesRequest,
      result: RolesResponseSharedApiResponse
    },
    delete: {
      params: {
        id: number;
      },
      requestBody: null,
      result: null
    }
  },
  "/admin/Roles/Role": {
    post: {
      params: {

      },
      requestBody: RolesRequest,
      result: null
    }
  },
  "/admin/Roles/Role/UserByListRoles": {
    get: {
      params: {
        ids: number[] | undefined;
      },
      requestBody: null,
      result: UsuarioResponseSharedApiResponse
    }
  },
  "/schedules/Schedule/paginated": {
    get: {
      params: {
        DirectoryId: number | undefined;
        GetDaysOff: boolean | undefined;
        EntityKey: string | undefined;
        Search: string | undefined;
        CreatedFrom: string | undefined;
        CreatedTo: string | undefined;
        OrderBy: string | undefined;
        Include: string | undefined;
        page: number | undefined;
        pageSize: number | undefined;
        Filters: Record<string, string> | undefined;
        SourceFilters: any[] | undefined;
        Target: string | undefined;
        OnlyActives: boolean | undefined;
        GetIsHistory: boolean | undefined;
      },
      requestBody: null,
      result: ScheduleResponsePaginatedResponse
    }
  },
  "/schedules/Schedule/{id}": {
    get: {
      params: {
        id: number;
      },
      requestBody: null,
      result: ScheduleResponseSharedApiResponse
    },
    put: {
      params: {
        id: number;
      },
      requestBody: ScheduleRequest,
      result: ScheduleResponseSharedApiResponse
    },
    delete: {
      params: {
        id: number;
      },
      requestBody: null,
      result: null
    }
  },
  "/schedules/Schedule": {
    post: {
      params: {

      },
      requestBody: ScheduleRequest,
      result: null
    }
  },
  "/schedules/Schedule/available-times/{directoryId}": {
    get: {
      params: {
        directoryId: number;
        date: string | undefined;
      },
      requestBody: null,
      result: AvailableTimeResponse[]
    }
  },
  "/schedules/Schedule/occupied-dates/{directoryId}": {
    get: {
      params: {
        directoryId: number;
        startDate: string | undefined;
        endDate: string | undefined;
      },
      requestBody: null,
      result: null
    }
  },
  "/Section": {
    post: {
      params: {

      },
      requestBody: SectionRequest,
      result: null
    },
    get: {
      params: {
        page: string | undefined;
      },
      requestBody: null,
      result: null
    }
  },
  "/Section/{id}": {
    put: {
      params: {
        id: number;
      },
      requestBody: SectionRequest,
      result: null
    }
  },
  "/sender/send-email-resend": {
    post: {
      params: {

      },
      requestBody: EmailRequest,
      result: null
    }
  },
  "/sender/send-brevo-email": {
    post: {
      params: {

      },
      requestBody: EmailBrevoRequest,
      result: null
    }
  },
  "/admin/catalogs/servico/paginated": {
    get: {
      params: {
        EntityKey: string | undefined;
        Search: string | undefined;
        CreatedFrom: string | undefined;
        CreatedTo: string | undefined;
        OrderBy: string | undefined;
        Include: string | undefined;
        page: number | undefined;
        pageSize: number | undefined;
        Filters: Record<string, string> | undefined;
        SourceFilters: any[] | undefined;
        Target: string | undefined;
        OnlyActives: boolean | undefined;
        GetIsHistory: boolean | undefined;
      },
      requestBody: null,
      result: ServicoResponsePaginatedResponse
    }
  },
  "/admin/catalogs/servico/url/{url}": {
    get: {
      params: {
        url: string;
      },
      requestBody: null,
      result: ServicoResponseSharedApiResponse
    }
  },
  "/admin/catalogs/servico/{id}": {
    get: {
      params: {
        id: number;
      },
      requestBody: null,
      result: ServicoResponseSharedApiResponse
    },
    put: {
      params: {
        id: number;
      },
      requestBody: ServicoRequest,
      result: ServicoResponseSharedApiResponse
    },
    delete: {
      params: {
        id: number;
      },
      requestBody: null,
      result: null
    }
  },
  "/admin/catalogs/servico": {
    post: {
      params: {

      },
      requestBody: ServicoRequest,
      result: null
    }
  },
  "/admin/catalogs/Setor/paginated": {
    get: {
      params: {
        EntityKey: string | undefined;
        Search: string | undefined;
        CreatedFrom: string | undefined;
        CreatedTo: string | undefined;
        OrderBy: string | undefined;
        Include: string | undefined;
        page: number | undefined;
        pageSize: number | undefined;
        Filters: Record<string, string> | undefined;
        SourceFilters: any[] | undefined;
        Target: string | undefined;
        OnlyActives: boolean | undefined;
        GetIsHistory: boolean | undefined;
      },
      requestBody: null,
      result: SetorResponsePaginatedResponse
    }
  },
  "/admin/catalogs/Setor/paginated-by-user": {
    get: {
      params: {
        ids: number[] | undefined;
        EntityKey: string | undefined;
        Search: string | undefined;
        CreatedFrom: string | undefined;
        CreatedTo: string | undefined;
        OrderBy: string | undefined;
        Include: string | undefined;
        page: number | undefined;
        pageSize: number | undefined;
        Filters: Record<string, string> | undefined;
        SourceFilters: any[] | undefined;
        Target: string | undefined;
        OnlyActives: boolean | undefined;
        GetIsHistory: boolean | undefined;
      },
      requestBody: null,
      result: SetorResponsePaginatedResponse
    }
  },
  "/admin/catalogs/Setor/url/{url}": {
    get: {
      params: {
        url: string;
      },
      requestBody: null,
      result: SetorResponseSharedApiResponse
    }
  },
  "/admin/catalogs/Setor/{id}": {
    get: {
      params: {
        id: number;
      },
      requestBody: null,
      result: SetorResponseSharedApiResponse
    },
    put: {
      params: {
        id: number;
      },
      requestBody: SetorRequest,
      result: SetorResponseSharedApiResponse
    },
    delete: {
      params: {
        id: number;
      },
      requestBody: null,
      result: null
    }
  },
  "/admin/catalogs/Setor": {
    post: {
      params: {

      },
      requestBody: SetorRequest,
      result: null
    }
  },
  "/utils/shipping/calculate": {
    post: {
      params: {

      },
      requestBody: ShippingQuoteRequest,
      result: ShippingQuoteResponse
    }
  },
  "/Sitemap/xml": {
    get: {
      params: {

      },
      requestBody: null,
      result: null
    }
  },
  "/Sitemap/json": {
    get: {
      params: {

      },
      requestBody: null,
      result: null
    }
  },
  "/admin/catalogs/Status/paginated": {
    get: {
      params: {
        EntityKey: string | undefined;
        Search: string | undefined;
        CreatedFrom: string | undefined;
        CreatedTo: string | undefined;
        OrderBy: string | undefined;
        Include: string | undefined;
        page: number | undefined;
        pageSize: number | undefined;
        Filters: Record<string, string> | undefined;
        SourceFilters: any[] | undefined;
        Target: string | undefined;
        OnlyActives: boolean | undefined;
        GetIsHistory: boolean | undefined;
      },
      requestBody: null,
      result: StatusResponsePaginatedResponse
    }
  },
  "/admin/catalogs/Status/url/{url}": {
    get: {
      params: {
        url: string;
      },
      requestBody: null,
      result: StatusResponseSharedApiResponse
    }
  },
  "/admin/catalogs/Status/{id}": {
    get: {
      params: {
        id: number;
      },
      requestBody: null,
      result: StatusResponseSharedApiResponse
    },
    put: {
      params: {
        id: number;
      },
      requestBody: StatusRequest,
      result: StatusResponseSharedApiResponse
    },
    delete: {
      params: {
        id: number;
      },
      requestBody: null,
      result: null
    }
  },
  "/admin/catalogs/Status": {
    post: {
      params: {

      },
      requestBody: StatusRequest,
      result: null
    }
  },
  "/billing/subscription-feature-access/{planId}": {
    get: {
      params: {
        planId: number;
      },
      requestBody: null,
      result: null
    }
  },
  "/billing/subscription-feature-access/{planId}/action/{action}": {
    get: {
      params: {
        planId: number;
        action: string;
      },
      requestBody: null,
      result: null
    }
  },
  "/billing/subscription-feature-access/{planId}/check": {
    get: {
      params: {
        planId: number;
        tableAction: string | undefined;
        tableId: number | undefined;
      },
      requestBody: null,
      result: null
    }
  },
  "/billing/subscriptionplans": {
    post: {
      params: {

      },
      requestBody: SubscriptionPlanRequest,
      result: null
    }
  },
  "/billing/subscriptionplans/plan/paginated": {
    get: {
      params: {
        CourseId: number | undefined;
        EntityKey: string | undefined;
        Search: string | undefined;
        CreatedFrom: string | undefined;
        CreatedTo: string | undefined;
        OrderBy: string | undefined;
        Include: string | undefined;
        page: number | undefined;
        pageSize: number | undefined;
        Filters: Record<string, string> | undefined;
        SourceFilters: any[] | undefined;
        Target: string | undefined;
        OnlyActives: boolean | undefined;
        GetIsHistory: boolean | undefined;
      },
      requestBody: null,
      result: SubscriptionPlanResponsePaginatedResponse
    }
  },
  "/billing/subscriptionplans/plans/with-coupon": {
    get: {
      params: {
        CouponTypeId: number | undefined;
        Value: any | undefined;
        AllowFullDiscount: boolean | undefined;
        Page: number | undefined;
        PageSize: number | undefined;
        ApiKey: string | undefined;
        BaseUrl: string | undefined;
        ProviderType: any | undefined;
      },
      requestBody: null,
      result: CouponPlanResponsePaginatedResponse
    }
  },
  "/billing/subscriptionplans/plan/{id}": {
    get: {
      params: {
        id: number;
      },
      requestBody: null,
      result: SubscriptionResponsePaginatedResponse
    }
  },
  "/billing/subscriptionplans/plan/update": {
    put: {
      params: {
        id: number | undefined;
      },
      requestBody: SubscriptionPlanRequest,
      result: SubscriptionResponse
    }
  },
  "/billing/subscriptionplans/plan/delete": {
    delete: {
      params: {
        id: number | undefined;
      },
      requestBody: null,
      result: null
    }
  },
  "/billing/subscriptionplans/order/internal/{id}": {
    get: {
      params: {
        id: number;
      },
      requestBody: null,
      result: SubscriptionPlanOrderResponsePaginatedResponse
    }
  },
  "/billing/subscriptionplans/order/internal/userid/{id}": {
    get: {
      params: {
        id: number;
      },
      requestBody: null,
      result: SubscriptionPlanOrderResponsePaginatedResponse
    }
  },
  "/billing/subscriptionplans/order/internal/paginated": {
    get: {
      params: {
        UsuarioId: number | undefined;
        EntityKey: string | undefined;
        Search: string | undefined;
        CreatedFrom: string | undefined;
        CreatedTo: string | undefined;
        OrderBy: string | undefined;
        Include: string | undefined;
        page: number | undefined;
        pageSize: number | undefined;
        Filters: Record<string, string> | undefined;
        SourceFilters: any[] | undefined;
        Target: string | undefined;
        OnlyActives: boolean | undefined;
        GetIsHistory: boolean | undefined;
      },
      requestBody: null,
      result: SubscriptionPlanOrderResponsePaginatedResponse
    }
  },
  "/billing/subscriptionplans/cupons/paginated": {
    get: {
      params: {
        couponId: number | undefined;
        EntityKey: string | undefined;
        Search: string | undefined;
        CreatedFrom: string | undefined;
        CreatedTo: string | undefined;
        OrderBy: string | undefined;
        Include: string | undefined;
        page: number | undefined;
        pageSize: number | undefined;
        Filters: Record<string, string> | undefined;
        SourceFilters: any[] | undefined;
        Target: string | undefined;
        OnlyActives: boolean | undefined;
        GetIsHistory: boolean | undefined;
      },
      requestBody: null,
      result: UsedCuponsResponsePaginatedResponse
    }
  },
  "/billing/subscriptionplans/order/internal/history/paginated/{userId}": {
    get: {
      params: {
        userId: number;
      },
      requestBody: null,
      result: SubscriptionPlanOrderHistoryResponsePaginatedResponse
    }
  },
  "/billing/subscriptionplans/order/internal/history/paginated/me": {
    get: {
      params: {

      },
      requestBody: null,
      result: SubscriptionPlanOrderHistoryResponsePaginatedResponse
    }
  },
  "/billing/subscriptionplans/order/provider/{id}": {
    get: {
      params: {
        id: string;
      },
      requestBody: null,
      result: SubscriptionResponsePaginatedResponse
    }
  },
  "/billing/subscriptionplans/order/provider/paginated": {
    get: {
      params: {
        Customer: string | undefined;
        BillingType: string | undefined;
        Status: string | undefined;
        Page: number | undefined;
        PageSize: number | undefined;
        ApiKey: string | undefined;
        BaseUrl: string | undefined;
        ProviderType: any | undefined;
      },
      requestBody: null,
      result: SubscriptionResponsePaginatedResponse
    }
  },
  "/billing/subscriptionplans/order/credit-card": {
    put: {
      params: {

      },
      requestBody: CreditDto,
      result: CreditCardUpdateResponsePaginatedResponse
    }
  },
  "/billing/subscriptionplans/order/cancel": {
    delete: {
      params: {
        id: string | undefined;
      },
      requestBody: null,
      result: null
    }
  },
  "/billing/subscriptionplans/order/inactive": {
    delete: {
      params: {
        id: number | undefined;
      },
      requestBody: null,
      result: null
    }
  },
  "/billing/subscriptionplans/order/get-expired-subscriptions": {
    get: {
      params: {

      },
      requestBody: null,
      result: boolean
    }
  },
  "/billing/subscriptionplans/checkout": {
    post: {
      params: {

      },
      requestBody: SubscriptionCheckoutRequest,
      result: CheckoutResponseResultDto
    }
  },
  "/billing/subscriptionplans/billing-type": {
    get: {
      params: {

      },
      requestBody: null,
      result: null
    }
  },
  "/billing/subscriptionplans/billing-interval": {
    get: {
      params: {

      },
      requestBody: null,
      result: null
    }
  },
  "/billing/subscriptionplans/payment-status": {
    get: {
      params: {

      },
      requestBody: null,
      result: null
    }
  },
  "/billing/subscriptionplans/subscription-status": {
    get: {
      params: {

      },
      requestBody: null,
      result: null
    }
  },
  "/billing/subscriptionplans/feature/create": {
    post: {
      params: {

      },
      requestBody: SubscriptionPlanFeatureRequest,
      result: null
    }
  },
  "/billing/subscriptionplans/feature/paginated": {
    get: {
      params: {
        EntityKey: string | undefined;
        Search: string | undefined;
        CreatedFrom: string | undefined;
        CreatedTo: string | undefined;
        OrderBy: string | undefined;
        Include: string | undefined;
        page: number | undefined;
        pageSize: number | undefined;
        Filters: Record<string, string> | undefined;
        SourceFilters: any[] | undefined;
        Target: string | undefined;
        OnlyActives: boolean | undefined;
        GetIsHistory: boolean | undefined;
      },
      requestBody: null,
      result: SubscriptionPlanFeatureResponsePaginatedResponse
    }
  },
  "/billing/subscriptionplans/feature/{id}": {
    get: {
      params: {
        id: number;
      },
      requestBody: null,
      result: SubscriptionPlanResponsePaginatedResponse
    }
  },
  "/billing/subscriptionplans/feature/update": {
    put: {
      params: {
        id: number | undefined;
      },
      requestBody: SubscriptionPlanFeatureRequest,
      result: SubscriptionPlanFeatureResponse
    }
  },
  "/billing/subscriptionplans/feature/delete": {
    delete: {
      params: {
        id: number | undefined;
      },
      requestBody: null,
      result: null
    }
  },
  "/billing/subscriptionplans/feature/subscriptionfeatures": {
    get: {
      params: {

      },
      requestBody: null,
      result: PlanDto
    }
  },
  "/admin/properties/TipoCategoria/paginated": {
    get: {
      params: {
        EntityKey: string | undefined;
        Search: string | undefined;
        CreatedFrom: string | undefined;
        CreatedTo: string | undefined;
        OrderBy: string | undefined;
        Include: string | undefined;
        page: number | undefined;
        pageSize: number | undefined;
        Filters: Record<string, string> | undefined;
        SourceFilters: any[] | undefined;
        Target: string | undefined;
        OnlyActives: boolean | undefined;
        GetIsHistory: boolean | undefined;
      },
      requestBody: null,
      result: TipoCategoriaResponsePaginatedResponse
    }
  },
  "/admin/properties/TipoCategoria/url/{url}": {
    get: {
      params: {
        url: string;
      },
      requestBody: null,
      result: TipoCategoriaResponseSharedApiResponse
    }
  },
  "/admin/properties/TipoCategoria/{id}": {
    get: {
      params: {
        id: number;
      },
      requestBody: null,
      result: TipoCategoriaResponseSharedApiResponse
    },
    put: {
      params: {
        id: number;
      },
      requestBody: TipoCategoriaRequest,
      result: TipoCategoriaResponseSharedApiResponse
    },
    delete: {
      params: {
        id: number;
      },
      requestBody: null,
      result: null
    }
  },
  "/admin/properties/TipoCategoria": {
    post: {
      params: {

      },
      requestBody: TipoCategoriaRequest,
      result: null
    }
  },
  "/Trip/list": {
    get: {
      params: {
        Filter: string | undefined;
        EntityKey: string | undefined;
        Search: string | undefined;
        CreatedFrom: string | undefined;
        CreatedTo: string | undefined;
        OrderBy: string | undefined;
        Include: string | undefined;
        page: number | undefined;
        pageSize: number | undefined;
        Filters: Record<string, string> | undefined;
        SourceFilters: any[] | undefined;
        Target: string | undefined;
        OnlyActives: boolean | undefined;
        GetIsHistory: boolean | undefined;
      },
      requestBody: null,
      result: TripResponsePaginatedResponse
    }
  },
  "/Trip/{guid}/delete": {
    get: {
      params: {
        guid: string;
      },
      requestBody: null,
      result: null
    }
  },
  "/Trip/{guid}": {
    get: {
      params: {
        guid: string;
      },
      requestBody: null,
      result: TripDetailResponse
    },
    put: {
      params: {
        guid: string;
      },
      requestBody: TripUpdateResponse,
      result: TripUpdateResponseSharedApiResponse
    }
  },
  "/Trip/favorite": {
    get: {
      params: {

      },
      requestBody: null,
      result: TripDetailResponse[]
    },
    post: {
      params: {

      },
      requestBody: FavoriteTripRequest,
      result: FavoriteTripResponse
    }
  },
  "/Trip/user/trips": {
    get: {
      params: {

      },
      requestBody: null,
      result: TripDetailResponse[]
    }
  },
  "/Trip/public": {
    get: {
      params: {

      },
      requestBody: null,
      result: TripDetailResponse[]
    }
  },
  "/Trip/list/allow-trips": {
    get: {
      params: {

      },
      requestBody: null,
      result: TripDetailResponse[]
    }
  },
  "/Trip/{guid}/stops": {
    post: {
      params: {
        guid: string;
      },
      requestBody: TripStopDto,
      result: TripStopResponse
    },
    get: {
      params: {
        guid: string;
      },
      requestBody: null,
      result: ReplaceStopsResponse
    }
  },
  "/Trip/{guid}/stops/inbulk": {
    post: {
      params: {
        guid: string;
      },
      requestBody: ReplaceStopsDto,
      result: ReplaceStopsResponse
    }
  },
  "/Trip/stops/{id}": {
    put: {
      params: {
        id: number;
      },
      requestBody: TripStopDto,
      result: TripStopResponse
    },
    delete: {
      params: {
        id: number;
      },
      requestBody: null,
      result: string
    }
  },
  "/Trip/{guid}/copy": {
    post: {
      params: {
        guid: string;
      },
      requestBody: null,
      result: string
    }
  },
  "/admin/core/Usuario/paginated": {
    get: {
      params: {
        RoleGate: string | undefined;
        courseGuid: string | undefined;
        EntityKey: string | undefined;
        Search: string | undefined;
        CreatedFrom: string | undefined;
        CreatedTo: string | undefined;
        OrderBy: string | undefined;
        Include: string | undefined;
        page: number | undefined;
        pageSize: number | undefined;
        Filters: Record<string, string> | undefined;
        SourceFilters: any[] | undefined;
        Target: string | undefined;
        OnlyActives: boolean | undefined;
        GetIsHistory: boolean | undefined;
      },
      requestBody: null,
      result: UsuarioResponsePaginatedResponse
    }
  },
  "/admin/core/Usuario/combo-paginated": {
    get: {
      params: {
        RoleGate: string | undefined;
        courseGuid: string | undefined;
        EntityKey: string | undefined;
        Search: string | undefined;
        CreatedFrom: string | undefined;
        CreatedTo: string | undefined;
        OrderBy: string | undefined;
        Include: string | undefined;
        page: number | undefined;
        pageSize: number | undefined;
        Filters: Record<string, string> | undefined;
        SourceFilters: any[] | undefined;
        Target: string | undefined;
        OnlyActives: boolean | undefined;
        GetIsHistory: boolean | undefined;
      },
      requestBody: null,
      result: UsuarioResponsePaginatedResponse
    }
  },
  "/admin/core/Usuario/{id}": {
    get: {
      params: {
        id: number;
      },
      requestBody: null,
      result: UsuarioResponseSharedApiResponse
    },
    put: {
      params: {
        id: number;
      },
      requestBody: UsuarioRequest,
      result: UsuarioResponseSharedApiResponse
    },
    delete: {
      params: {
        id: number;
      },
      requestBody: null,
      result: null
    }
  },
  "/admin/core/Usuario": {
    post: {
      params: {

      },
      requestBody: UsuarioRequest,
      result: null
    }
  },
  "/admin/core/Usuario/GetRolesByUser/{id}": {
    get: {
      params: {
        id: number;
      },
      requestBody: null,
      result: RolesResponseSharedApiResponse
    }
  },
  "/admin/core/Usuario/AssignRole": {
    post: {
      params: {

      },
      requestBody: UsuarioRolesRequest,
      result: null
    }
  },
  "/admin/core/Usuario/Unassign/{id}": {
    delete: {
      params: {
        id: number;
      },
      requestBody: null,
      result: null
    }
  },
  "/admin/catalogs/video/paginated": {
    get: {
      params: {
        EntityKey: string | undefined;
        Search: string | undefined;
        CreatedFrom: string | undefined;
        CreatedTo: string | undefined;
        OrderBy: string | undefined;
        Include: string | undefined;
        page: number | undefined;
        pageSize: number | undefined;
        Filters: Record<string, string> | undefined;
        SourceFilters: any[] | undefined;
        Target: string | undefined;
        OnlyActives: boolean | undefined;
        GetIsHistory: boolean | undefined;
      },
      requestBody: null,
      result: VideoResponsePaginatedResponse
    }
  },
  "/admin/catalogs/video/url/{url}": {
    get: {
      params: {
        url: string;
      },
      requestBody: null,
      result: VideoResponseSharedApiResponse
    }
  },
  "/admin/catalogs/video/{id}": {
    get: {
      params: {
        id: number;
      },
      requestBody: null,
      result: VideoResponseSharedApiResponse
    },
    put: {
      params: {
        id: number;
      },
      requestBody: VideoRequest,
      result: VideoResponseSharedApiResponse
    },
    delete: {
      params: {
        id: number;
      },
      requestBody: null,
      result: null
    }
  },
  "/admin/catalogs/video": {
    post: {
      params: {

      },
      requestBody: VideoRequest,
      result: null
    }
  },
  "/schedules/WorkPeriod/paginated": {
    get: {
      params: {
        DirectoryId: number | undefined;
        EntityKey: string | undefined;
        Search: string | undefined;
        CreatedFrom: string | undefined;
        CreatedTo: string | undefined;
        OrderBy: string | undefined;
        Include: string | undefined;
        page: number | undefined;
        pageSize: number | undefined;
        Filters: Record<string, string> | undefined;
        SourceFilters: any[] | undefined;
        Target: string | undefined;
        OnlyActives: boolean | undefined;
        GetIsHistory: boolean | undefined;
      },
      requestBody: null,
      result: WorkPeriodResponsePaginatedResponse
    }
  },
  "/schedules/WorkPeriod/{id}": {
    get: {
      params: {
        id: number;
      },
      requestBody: null,
      result: WorkPeriodResponseSharedApiResponse
    },
    put: {
      params: {
        id: number;
      },
      requestBody: WorkPeriodRequest,
      result: WorkPeriodResponseSharedApiResponse
    },
    delete: {
      params: {
        id: number;
      },
      requestBody: null,
      result: null
    }
  },
  "/schedules/WorkPeriod": {
    post: {
      params: {

      },
      requestBody: WorkPeriodRequest,
      result: null
    }
  }
};

export interface AccountType {

}

export interface Address {
  cep?: string;
  cidade?: string;
  localidade?: string;
  estado?: string;
  logradouro?: string;
  complemento?: string;
  bairro?: string;
  numero?: string;
}

export interface AddressDto {
  id?: number;
  isActive?: boolean;
  isDeleted?: boolean;
  createdAt?: string;
  updatedAt?: string;
  street?: string;
  number?: string;
  postalCode?: string;
  city?: string;
  state?: string;
  county?: string;
  complement?: string;
}

export interface AddressInterestPoint {
  id?: number;
  directoryAddressId?: number;
  name: string;
  distanceInKm?: number;
  iconTypeId?: number;
  description?: string;
  directoryAddress?: DirectoryAddress;
  iconType?: IconType;
}

export interface AddressRelationResponse {
  relationId?: number;
  title?: string;
  addressId?: number;
  street?: string;
  number?: string;
  complement?: string;
  district?: string;
  city?: string;
  state?: string;
  zipCode?: string;
  createdAt?: string;
}

export interface AddressResponse {
  logradouro?: string;
  bairro?: string;
  localidade?: string;
  uf?: string;
  complemento?: string;
  numero?: string;
  zipCode?: string;
  lat?: string;
  lng?: string;
  fullAddress?: string;
}

export interface ArtigoRequest {
  id?: number;
  ativo?: boolean;
  excluido?: boolean;
  destaque?: boolean;
  ordem?: number;
  dataCriacao?: string;
  dataEdicao?: string;
  titulo?: string;
  subtitulo?: string;
  descricao?: string;
  tags?: string;
  url?: string;
  slug?: string;
  jsonContent?: string;
  categoriaId?: number;
}

export interface ArtigoResponse {
  id?: number;
  ativo?: boolean;
  excluido?: boolean;
  destaque?: boolean;
  ordem?: number;
  dataCriacao?: string;
  dataEdicao?: string;
  titulo?: string;
  subtitulo?: string;
  descricao?: string;
  tags?: string;
  url?: string;
  slug?: string;
  jsonContent?: string;
  categoriaId?: number;
}

export interface ArtigoResponsePaginatedResponse {
  success?: boolean;
  message?: string;
  item?: ArtigoResponse[];
  pagination?: PaginatedJson;
  items?: ArtigoResponse[];
}

export interface ArtigoResponseSharedApiResponse {
  success?: boolean;
  message?: string;
  item?: ArtigoResponse;
}

export interface Assembly {
  definedTypes?: TypeInfo[];
  exportedTypes?: Type[];
  codeBase?: string;
  entryPoint?: MethodInfo;
  fullName?: string;
  imageRuntimeVersion?: string;
  isDynamic?: boolean;
  location?: string;
  reflectionOnly?: boolean;
  isCollectible?: boolean;
  isFullyTrusted?: boolean;
  customAttributes?: CustomAttributeData[];
  escapedCodeBase?: string;
  manifestModule?: Module;
  modules?: Module[];
  globalAssemblyCache?: boolean;
  hostContext?: number;
  securityRuleSet?: SecurityRuleSet;
}

export interface AvailableTimeResponse {
  startTime?: string;
  vagasRestantes?: number;
}

export interface BankAccountInfo {
  bank?: string;
  accountName?: string;
  accountNumber?: string;
  accountDigit?: string;
  accountType?: AccountType;
}

export interface BillingInterval {

}

export interface BillingPeriod {

}

export interface BillingSummaryResponse {
  totalRevenue?: number;
  growthPercent?: number;
  totalFees?: number;
  percentualFess?: number;
  availableBalance?: number;
  billingTransactionResponses?: BillingTransactionResponse[];
}

export interface BillingTransactionResponse {
  reference?: string;
  description?: string;
  date?: string;
  type?: string;
  status?: string;
  amount?: number;
  isCredit?: boolean;
}

export interface BillingType {

}

export interface Blog {
  id?: number;
  ativo?: boolean;
  excluido?: boolean;
  destaque?: boolean;
  ordem?: number;
  dataCriacao?: string;
  dataEdicao?: string;
  titulo?: string;
  subtitulo?: string;
  descricao?: string;
  tags?: string;
  url?: string;
  slug?: string;
  jsonContent?: string;
  entityKey?: string;
  categoriaId?: number;
  categoria?: Categoria;
  directoryId?: number;
  userId?: number;
  directory?: DirectoryEntity;
  user?: Usuario;
  isOnHold?: boolean;
}

export interface BlogPage {
  head?: Head;
  body?: Body;
  page?: Item;
  posts?: Item[];
  destaques?: Item[];
  categorias?: Item[];
  pagination?: Pagination;
}

export interface BlogRequest {
  id?: number;
  ativo?: boolean;
  excluido?: boolean;
  destaque?: boolean;
  ordem?: number;
  dataCriacao?: string;
  dataEdicao?: string;
  titulo?: string;
  subtitulo?: string;
  descricao?: string;
  tags?: string;
  url?: string;
  slug?: string;
  jsonContent?: string;
  entityKey?: string;
  categoria?: CategoriaDto;
  categoriaId?: number;
  directoryId?: number;
  userId?: number;
  isOnHold?: boolean;
}

export interface BlogResponse {
  id?: number;
  ativo?: boolean;
  excluido?: boolean;
  destaque?: boolean;
  ordem?: number;
  dataCriacao?: string;
  dataEdicao?: string;
  titulo?: string;
  subtitulo?: string;
  descricao?: string;
  tags?: string;
  url?: string;
  slug?: string;
  jsonContent?: string;
  entityKey?: string;
  categoria?: CategoriaDto;
  categoriaId?: number;
  directoryId?: number;
  isOnHold?: boolean;
  directory?: DirectoryDto;
  usuario?: UsuarioResponse;
}

export interface BlogResponsePaginatedResponse {
  success?: boolean;
  message?: string;
  item?: BlogResponse[];
  pagination?: SharedPaginatedJson;
  items?: BlogResponse[];
}

export interface BlogResponseSharedApiResponse {
  success?: boolean;
  message?: string;
  item?: BlogResponse;
}

export interface Boat {
  id?: number;
  isActive?: boolean;
  isDeleted?: boolean;
  createdAt?: string;
  updatedAt?: string;
  guid?: string;
  name?: string;
  registerNumber?: string;
  autonomyTime?: number;
  type?: VehicleTypeEnum;
  driverId?: number;
  driver?: Employee;
  toiletQuantity?: number;
}

export interface BoatRequest {
  id?: number;
  isActive?: boolean;
  isDeleted?: boolean;
  createdAt?: string;
  updatedAt?: string;
  guid?: string;
  name?: string;
  registerNumber?: string;
  autonomyTime?: number;
  type?: VehicleTypeEnum;
  driverId?: number;
  toiletQuantity?: number;
  metadataRelations?: MetadataRelationRequest[];
  driver?: EmployeeRequest;
}

export interface BoatResponse {
  id?: number;
  isActive?: boolean;
  isDeleted?: boolean;
  createdAt?: string;
  updatedAt?: string;
  guid?: string;
  name?: string;
  registerNumber?: string;
  autonomyTime?: number;
  type?: VehicleTypeEnum;
  driverId?: number;
  toiletQuantity?: number;
  typeName?: string;
  createdAtFormatted?: string;
  updatedAtFormatted?: string;
  driver?: EmployeeResponse;
  files?: MetadataRelationResponse[];
}

export interface Body {
  bodyScripts?: string;
  tituloBanner?: string;
  descricaoBanner?: string;
  subtitulo?: string;
  descricao?: string;
  nossaHistoria?: string;
  solucoesPersonalizadas?: string;
}

export interface BookingLimitTypeEnum {

}

export interface BusinessPurchaseRuleDto {
  id?: number;
  guid?: string;
  minimumPurchaseValue?: number;
  maximumPurchaseValue?: number;
}

export interface BusinessPurchaseRuleRequest {
  id?: number;
  isActive?: boolean;
  isDeleted?: boolean;
  createdAt?: string;
  updatedAt?: string;
  minimumPurchaseValue?: number;
  maximumPurchaseValue?: number;
}

export interface BusinessRequest {
  id?: number;
  isActive?: boolean;
  isDeleted?: boolean;
  createdAt?: string;
  updatedAt?: string;
  guid?: string;
  companyName?: string;
  companyEmail?: string;
  description?: string;
  incomeValue?: number;
  document?: string;
  phone?: string;
  address?: AddressDto;
  companyType?: CompanyTypeEnum;
  userId?: number;
  isVerified?: boolean;
  instagram?: string;
  facebook?: string;
  x?: string;
  youtube?: string;
  fixedShipping?: number;
  shippingByDistance?: number;
  purchaseRuleId?: number;
  purchaseRule?: BusinessPurchaseRuleRequest;
  subAccountId?: number;
  addressId?: number;
  isMarSocial?: boolean;
  birthDate?: string;
  files?: MetadataRelationRequest[];
  bankInfo?: BankAccountInfo;
}

export interface BusinessResponse {
  id?: number;
  isActive?: boolean;
  isDeleted?: boolean;
  createdAt?: string;
  updatedAt?: string;
  guid?: string;
  companyName?: string;
  companyEmail?: string;
  description?: string;
  incomeValue?: number;
  document?: string;
  phone?: string;
  address?: AddressDto;
  companyType?: CompanyTypeEnum;
  userId?: number;
  isVerified?: boolean;
  instagram?: string;
  facebook?: string;
  x?: string;
  youtube?: string;
  fixedShipping?: number;
  shippingByDistance?: number;
  purchaseRuleId?: number;
  purchaseRule?: BusinessPurchaseRuleDto;
  usuarioName?: string;
  birthDate?: string;
  companyTypeName?: string;
  usuarioImagem?: string;
  subAccount?: SubAccountDto;
  files?: MetadataRelationResponse[];
  isMarSocial?: boolean;
}

export interface BusinessResponsePaginatedResponse {
  success?: boolean;
  message?: string;
  item?: BusinessResponse[];
  pagination?: SharedPaginatedJson;
  items?: BusinessResponse[];
}

export interface BusinessResponseSharedApiResponse {
  success?: boolean;
  message?: string;
  item?: BusinessResponse;
}

export interface BusinessValidationDto {
  hasData?: boolean;
  hasDocuments?: boolean;
  isAsaasVerified?: boolean;
  isVerified?: boolean;
  isAllOkay?: boolean;
  steps?: Record<string, ValidationStepDto>;
  message?: string;
  success?: boolean;
}

export interface BusinessValidationDtoPaginatedResponse {
  success?: boolean;
  message?: string;
  item?: BusinessValidationDto[];
  pagination?: SharedPaginatedJson;
  items?: BusinessValidationDto[];
}

export interface CallingConventions {

}

export interface Candidato {
  id?: number;
  ativo?: boolean;
  excluido?: boolean;
  destaque?: boolean;
  ordem?: number;
  dataCriacao?: string;
  dataEdicao?: string;
  titulo?: string;
  subtitulo?: string;
  descricao?: string;
  tags?: string;
  url?: string;
  slug?: string;
  jsonContent?: string;
  name?: string;
  cpf?: string;
  email?: string;
  phone?: string;
  jobOpportunityXCandidato?: JobOpportunityXCandidato[];
}

export interface CandidatoRequest {
  id?: number;
  ativo?: boolean;
  excluido?: boolean;
  destaque?: boolean;
  ordem?: number;
  dataCriacao?: string;
  dataEdicao?: string;
  titulo?: string;
  subtitulo?: string;
  descricao?: string;
  tags?: string;
  url?: string;
  slug?: string;
  jsonContent?: string;
  name?: string;
  cpf?: string;
  email?: string;
  phone?: string;
  candidatoId?: number;
  jobOpportunityId?: number;
  statusId?: number;
  mensagem?: string;
  curriculum?: string;
}

export interface CandidatoResponse {
  id?: number;
  ativo?: boolean;
  excluido?: boolean;
  destaque?: boolean;
  ordem?: number;
  dataCriacao?: string;
  dataEdicao?: string;
  titulo?: string;
  subtitulo?: string;
  descricao?: string;
  tags?: string;
  url?: string;
  slug?: string;
  jsonContent?: string;
  name?: string;
  cpf?: string;
  email?: string;
  phone?: string;
}

export interface CandidatoResponsePaginatedResponse {
  success?: boolean;
  message?: string;
  item?: CandidatoResponse[];
  pagination?: PaginatedJson;
  items?: CandidatoResponse[];
}

export interface CandidatoResponseSharedApiResponse {
  success?: boolean;
  message?: string;
  item?: CandidatoResponse;
}

export interface Cargo {
  id?: number;
  ativo?: boolean;
  excluido?: boolean;
  destaque?: boolean;
  ordem?: number;
  dataCriacao?: string;
  dataEdicao?: string;
  titulo?: string;
  subtitulo?: string;
  descricao?: string;
  tags?: string;
  url?: string;
  slug?: string;
  jsonContent?: string;
  setorId?: number;
  setor?: Setor;
  jobsOpportunity?: JobOpportunity[];
}

export interface CargoRequest {
  id?: number;
  ativo?: boolean;
  excluido?: boolean;
  destaque?: boolean;
  ordem?: number;
  dataCriacao?: string;
  dataEdicao?: string;
  titulo?: string;
  subtitulo?: string;
  descricao?: string;
  tags?: string;
  url?: string;
  slug?: string;
  jsonContent?: string;
  setorId?: number;
}

export interface CargoResponse {
  id?: number;
  ativo?: boolean;
  excluido?: boolean;
  destaque?: boolean;
  ordem?: number;
  dataCriacao?: string;
  dataEdicao?: string;
  titulo?: string;
  subtitulo?: string;
  descricao?: string;
  tags?: string;
  url?: string;
  slug?: string;
  jsonContent?: string;
  setorId?: number;
}

export interface CargoResponsePaginatedResponse {
  success?: boolean;
  message?: string;
  item?: CargoResponse[];
  pagination?: SharedPaginatedJson;
  items?: CargoResponse[];
}

export interface CargoResponseSharedApiResponse {
  success?: boolean;
  message?: string;
  item?: CargoResponse;
}

export interface Cart {
  id?: number;
  guid?: string;
  usuarioId?: number;
  createdAt?: string;
  updatedAt?: string;
  isFinalized?: boolean;
  finalizedAt?: string;
  usuario?: Usuario;
  items?: CartItem[];
}

export interface CartItem {
  id?: number;
  guid?: string;
  qty?: number;
  produtoId?: number;
  produto?: Produto;
  cartId?: number;
  cart?: Cart;
}

export interface CartItemRequest {
  cartGuid?: string;
  productGuid?: string;
  qty?: number;
}

export interface CartItemResponse {
  id?: number;
  qty?: number;
  produtoGuid?: string;
  cartGuid?: string;
}

export interface CartItemResponseResultPatternDto {
  success?: boolean;
  errors?: PayHubException[];
  message?: string;
  item?: CartItemResponse;
}

export interface CartItemStructureResponse {
  guid?: string;
  quantity?: number;
  priceInstallment?: number;
  pricePix?: number;
  priceOffer: number;
  price: number;
  total?: number;
  genericNode?: GenericNodeResponse;
  discount?: DiscountStructureResponse;
  paymentConfigResponse?: PaymentConfigResponse;
}

export interface CartStructurResponse {
  total?: number;
  quantity?: number;
  canBuy?: boolean;
  isFinalized?: boolean;
  discount?: DiscountStructureResponse;
  rulesConfigResponse?: RulesConfigResponse;
  cartItems?: CartItemStructureResponse[];
}

export interface CartStructurResponseSharedApiResponse {
  success?: boolean;
  message?: string;
  item?: CartStructurResponse;
}

export interface Categoria {
  id?: number;
  ativo?: boolean;
  excluido?: boolean;
  destaque?: boolean;
  ordem?: number;
  dataCriacao?: string;
  dataEdicao?: string;
  titulo?: string;
  subtitulo?: string;
  descricao?: string;
  tags?: string;
  url?: string;
  slug?: string;
  jsonContent?: string;
  servicos?: Servico[];
  blogs?: Blog[];
  tipoCategoriaId?: number;
  tipoCategoria?: TipoCategoria;
  entityKey?: string;
}

export interface CategoriaDto {
  id?: number;
  ativo?: boolean;
  excluido?: boolean;
  destaque?: boolean;
  ordem?: number;
  dataCriacao?: string;
  dataEdicao?: string;
  titulo?: string;
  subtitulo?: string;
  descricao?: string;
  tags?: string;
  url?: string;
  slug?: string;
  jsonContent?: string;
  entityKey?: string;
  tipoCategoriaId?: number;
}

export interface CategoriaRequest {
  id?: number;
  ativo?: boolean;
  excluido?: boolean;
  destaque?: boolean;
  ordem?: number;
  dataCriacao?: string;
  dataEdicao?: string;
  titulo?: string;
  subtitulo?: string;
  descricao?: string;
  tags?: string;
  url?: string;
  slug?: string;
  jsonContent?: string;
  entityKey?: string;
  tipoCategoriaId?: number;
}

export interface CategoriaResponse {
  id?: number;
  ativo?: boolean;
  excluido?: boolean;
  destaque?: boolean;
  ordem?: number;
  dataCriacao?: string;
  dataEdicao?: string;
  titulo?: string;
  subtitulo?: string;
  descricao?: string;
  tags?: string;
  url?: string;
  slug?: string;
  jsonContent?: string;
  entityKey?: string;
  tipoCategoriaId?: number;
  items?: BlogResponse[];
}

export interface CategoriaResponseIEnumerableApiResponse {
  success?: boolean;
  message?: string;
  item?: CategoriaResponse[];
}

export interface CategoriaResponsePaginatedResponse {
  success?: boolean;
  message?: string;
  item?: CategoriaResponse[];
  pagination?: PaginatedJson;
  items?: CategoriaResponse[];
}

export interface CategoriaResponseSharedApiResponse {
  success?: boolean;
  message?: string;
  item?: CategoriaResponse;
}

export interface ChangePasswordForgotRequest {
  token?: string;
  newPassword?: string;
  confirmNewPassword?: string;
}

export interface ChatIA {
  id?: number;
  usuarioId?: number;
  title?: string;
  dataCriacao?: string;
  conversationId?: string;
  threadId?: string;
  guid?: string;
  isActive?: boolean;
  isDeleted?: boolean;
  chatIAItems?: ChatIAItem[];
}

export interface ChatIAItem {
  id?: number;
  chatIAId?: number;
  usuarioId?: number;
  mensagem?: string;
  tipo?: string;
  dataEnvio?: string;
}

export interface ChatIAItemDto {
  usuarioId?: number;
  mensagem?: string;
}

export interface ChatIAListMessagesResponse {
  messageChatResponses?: MessageChatResponse[];
}

export interface ChatIAMessageResponse {
  messageResult?: string;
}

export interface ChatItem {
  id?: number;
  title?: string;
  data?: string;
  message?: string;
  image?: string;
  guid?: string;
}

export interface ChatListResponse {
  items?: ChatItem[];
}

export interface ChatNewResponse {
  title?: string;
}

export interface CheckoutDto {
  providerType?: ProviderType;
  apiKey?: string;
  subApiKey?: string;
  baseUrl?: string;
  customerName?: string;
  customerCpfCnpj?: string;
  customerEmail?: string;
  customerPhone?: string;
  customerObservations?: string;
  customerStreet?: string;
  customerNumber?: string;
  customerComplement?: string;
  customerDistrict?: string;
  customerCity?: string;
  customerState?: string;
  customerPostalCode?: string;
  customerCountry?: string;
  paymentDueDate?: string;
  paymentDescription?: string;
  paymentDaysAfterDueDateToRegistrationCancellation?: number;
  paymentExternalReference?: string;
  paymentInstallmentCount?: number;
  paymentTotalValue?: number;
  paymentInstallmentValue?: number;
  paymentPostalService?: boolean;
  paymentBillingType?: BillingType;
  paymentValue?: number;
  paymentCustomer?: string;
  paymentDiscountType?: string;
  paymentDiscountValue?: number;
  paymentDiscountDueDateLimitDays?: number;
  paymentInterestValue?: number;
  paymentFineValue?: number;
  paymentFineType?: string;
  paymentSplitWalletId?: string;
  paymentSplitFixedValue?: number;
  paymentSplitPercentualValue?: number;
  paymentSplitExternalReference?: string;
  paymentSplitDescription?: string;
  paymentCallbackSuccess?: string;
  paymentCallbackExpired?: string;
  paymentCallbackReceived?: string;
  paymentCallbackPaymentConfirmed?: string;
  paymentCreditCardToken?: string;
  subscriptionCycle?: BillingInterval;
  subscriptionNextDueDate?: string;
  subscriptionDescription?: string;
  subscriptionUpdatePendingPayments?: boolean;
  subscriptionBillingType?: BillingType;
  subscriptionValue?: number;
  subscriptionCustomer?: string;
  subscriptionDiscountType?: string;
  subscriptionDiscountValue?: number;
  subscriptionDiscountDueDateLimitDays?: number;
  subscriptionInterestValue?: number;
  subscriptionFineValue?: number;
  subscriptionCreditCardToken?: string;
  subscriptionFineType?: string;
  subscriptionSplitWalletId?: string;
  subscriptionSplitFixedValue?: number;
  subscriptionSplitPercentualValue?: number;
  subscriptionSplitExternalReference?: string;
  subscriptionSplitDescription?: string;
  subscriptionCallbackSuccess?: string;
  subscriptionCallbackExpired?: string;
  subscriptionCallbackReceived?: string;
  subscriptionCallbackPaymentConfirmed?: string;
  creditCardHolderName?: string;
  creditCardNumber?: string;
  creditCardExpiryMonth?: string;
  creditCardExpiryYear?: string;
  creditCardCCV?: string;
  remoteIp?: string;
  creditCardHolderInfoName?: string;
  creditCardHolderInfoEmail?: string;
  creditCardHolderInfoCpfCnpj?: string;
  creditCardHolderInfoPostalCode?: string;
  creditCardHolderInfoAddressNumber?: string;
  creditCardHolderInfoPhone?: string;
  creditCardHolderInfoAddressComplement?: string;
  creditCardHolderInfoMobilePhone?: string;
  splits?: SplitDto[];
}

export interface CheckoutResponse {
  paymentId?: string;
  subscriptionId?: string;
  paymentStatus?: PaymentStatus;
  subscriptionStatus?: SubscriptionStatus;
  invoiceUrl?: string;
  bankSlipUrl?: string;
  pixQrCode?: string;
  pixQrCodeImage?: string;
  transactionReceiptUrl?: string;
  paymentDate?: string;
  billingType?: BillingType;
  statusPaymentSubscription?: PaymentStatus;
  cardBrand?: string;
  cardLastDigits?: string;
}

export interface CheckoutResponseResultDto {
  success?: boolean;
  errors?: PayHubException[];
  message?: string;
  result?: CheckoutResponse;
}

export interface CollaboratorCreateOrUpdateRequest {
  name: string;
  email: string;
  phone?: string;
  cpf: string;
  sector?: string;
  position?: string;
  role: string;
  managerId?: number;
  managerSecundaryId?: number;
  directorId?: number;
  startDateUtc?: string;
  endDateUtc?: string;
  ativo?: boolean;
  excluido?: boolean;
}

export interface CollaboratorDto {
  id?: number;
  name?: string;
  email?: string;
  cpf?: string;
  phone?: string;
  sector?: string;
  position?: string;
  role?: string;
  managerId?: number;
  managerName?: string;
  managerSecundaryId?: number;
  managerSecundaryName?: string;
  directorId?: number;
  directorName?: string;
}

export interface CollaboratorDtoApiResponse {
  success?: boolean;
  message?: string;
  item?: CollaboratorDto;
}

export interface CollaboratorDtoPaginatedResponse {
  success?: boolean;
  message?: string;
  item?: CollaboratorDto[];
  pagination?: PaginatedJson;
  items?: CollaboratorDto[];
}

export interface Commodity {
  id?: number;
  title: string;
  iconTypeId?: number;
  iconType?: IconType;
  directoryCommodities?: DirectoryCommodity[];
}

export interface CompanyTypeEnum {

}

export interface ConfigurationResult {
  paymentIsEnabled?: boolean;
  hasGoogle?: boolean;
}

export interface ConfigurationSettingRequest {
  scope?: string;
  key?: string;
  value?: string;
  valueType?: string;
  isActive?: boolean;
  description?: string;
  seedVersion?: string;
  jsonContent?: string;
}

export interface ConfigurationSettingResponse {
  scope?: string;
  key?: string;
  value?: string;
  valueType?: string;
  isActive?: boolean;
  description?: string;
  seedVersion?: string;
  jsonContent?: string;
  id?: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface ConfigurationSettingResponsePaginatedResponse {
  success?: boolean;
  message?: string;
  item?: ConfigurationSettingResponse[];
  pagination?: SharedPaginatedJson;
  items?: ConfigurationSettingResponse[];
}

export interface ConfigurationSettingResponseSharedApiResponse {
  success?: boolean;
  message?: string;
  item?: ConfigurationSettingResponse;
}

export interface ConfigurationTokenRequest {
  key?: string;
  provider?: string;
  token?: string;
  refreshToken?: string;
  tokenType?: string;
  expiresAt?: string;
  isSeed?: boolean;
  isActive?: boolean;
  isVisible?: boolean;
  description?: string;
  jsonContent?: string;
}

export interface ConfigurationTokenResponse {
  key?: string;
  provider?: string;
  token?: string;
  refreshToken?: string;
  tokenType?: string;
  expiresAt?: string;
  isSeed?: boolean;
  isActive?: boolean;
  isVisible?: boolean;
  description?: string;
  jsonContent?: string;
  id?: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface ConfigurationTokenResponsePaginatedResponse {
  success?: boolean;
  message?: string;
  item?: ConfigurationTokenResponse[];
  pagination?: SharedPaginatedJson;
  items?: ConfigurationTokenResponse[];
}

export interface ConfigurationTokenResponseSharedApiResponse {
  success?: boolean;
  message?: string;
  item?: ConfigurationTokenResponse;
}

export interface ConstructorInfo {
  name?: string;
  declaringType?: Type;
  reflectedType?: Type;
  module?: Module;
  customAttributes?: CustomAttributeData[];
  isCollectible?: boolean;
  metadataToken?: number;
  attributes?: MethodAttributes;
  methodImplementationFlags?: MethodImplAttributes;
  callingConvention?: CallingConventions;
  isAbstract?: boolean;
  isConstructor?: boolean;
  isFinal?: boolean;
  isHideBySig?: boolean;
  isSpecialName?: boolean;
  isStatic?: boolean;
  isVirtual?: boolean;
  isAssembly?: boolean;
  isFamily?: boolean;
  isFamilyAndAssembly?: boolean;
  isFamilyOrAssembly?: boolean;
  isPrivate?: boolean;
  isPublic?: boolean;
  isConstructedGenericMethod?: boolean;
  isGenericMethod?: boolean;
  isGenericMethodDefinition?: boolean;
  containsGenericParameters?: boolean;
  methodHandle?: RuntimeMethodHandle;
  isSecurityCritical?: boolean;
  isSecuritySafeCritical?: boolean;
  isSecurityTransparent?: boolean;
  memberType?: MemberTypes;
}

export interface ContactDTO {
  name?: string;
  email?: string;
  phone?: string;
  state?: string;
  city?: string;
  rg?: string;
  cpf?: string;
  instagram?: string;
  date?: string;
  subject?: string;
  code?: string;
  message?: string;
  additionalFields?: Record<string, any>;
}

export interface ContactRequest {
  id?: number;
  ativo?: boolean;
  excluido?: boolean;
  destaque?: boolean;
  ordem?: number;
  dataCriacao?: string;
  dataEdicao?: string;
  titulo?: string;
  subtitulo?: string;
  descricao?: string;
  tags?: string;
  url?: string;
  slug?: string;
  jsonContent?: string;
  name?: string;
  email?: string;
  phone?: string;
  subject?: string;
  message?: string;
  entityKey?: string;
  cep?: string;
}

export interface ContactResponse {
  id?: number;
  ativo?: boolean;
  excluido?: boolean;
  destaque?: boolean;
  ordem?: number;
  dataCriacao?: string;
  dataEdicao?: string;
  titulo?: string;
  subtitulo?: string;
  descricao?: string;
  tags?: string;
  url?: string;
  slug?: string;
  jsonContent?: string;
  name?: string;
  email?: string;
  phone?: string;
  subject?: string;
  message?: string;
  entityKey?: string;
}

export interface ContactResponsePaginatedResponse {
  success?: boolean;
  message?: string;
  item?: ContactResponse[];
  pagination?: SharedPaginatedJson;
  items?: ContactResponse[];
}

export interface ContactResponseSharedApiResponse {
  success?: boolean;
  message?: string;
  item?: ContactResponse;
}

export interface CouponInfoResponse {
  discount?: number;
  discountFormatted?: string;
  discountType?: TypeDiscount;
  discountTypeName?: string;
  productsMessagesTarget?: ProductMessageTarget[];
}

export interface CouponPlanResponse {
  id?: number;
  name?: string;
  price?: number;
  priceWithCoupon?: number;
  canApplyCoupon?: boolean;
  message?: string;
}

export interface CouponPlanResponsePaginatedResponse {
  success?: boolean;
  message?: string;
  item?: CouponPlanResponse[];
  pagination?: SharedPaginatedJson;
  items?: CouponPlanResponse[];
}

export interface CouponRequest {
  nome?: string;
  codigo?: string;
  couponTypeId?: number;
  valor?: number;
  quantidade?: number;
  ativo?: boolean;
  dataInicio?: string;
  dataFim?: string;
  allowFullDiscount?: boolean;
  applyOnlyFirstPayment?: boolean;
  plansAccepted?: string;
}

export interface CouponResponse {
  id?: number;
  nome?: string;
  codigo?: string;
  ativo?: boolean;
  couponTypeId?: number;
  couponTypeName?: string;
  valor?: number;
  valorInt?: number;
  quantidade?: number;
  dataInicio?: string;
  dataFim?: string;
  allowFullDiscount?: boolean;
  planRestriction?: PlanRestrictionEnum;
  applyOnlyFirstPayment?: boolean;
  isPercentage?: boolean;
  plansAccepted?: string;
}

export interface CouponResponsePaginatedResponse {
  success?: boolean;
  message?: string;
  item?: CouponResponse[];
  pagination?: SharedPaginatedJson;
  items?: CouponResponse[];
}

export interface CouponResponseSharedApiResponse {
  success?: boolean;
  message?: string;
  item?: CouponResponse;
}

export interface CouponTypeResponse {
  id?: number;
  titulo?: string;
}

export interface CourseCategoryGroupResponse {
  categoryId?: number;
  categoryName?: string;
  courseQty?: number;
  courses?: CourseResponse[];
}

export interface CourseCategoryGroupResponsePaginatedResponse {
  success?: boolean;
  message?: string;
  item?: CourseCategoryGroupResponse[];
  pagination?: PaginatedJson;
  items?: CourseCategoryGroupResponse[];
}

export interface CourseCertificateRequest {
  pdfArchive: string;
  fontColor?: string;
  fontSize?: number;
  posTitleX?: number;
  posTitleY?: number;
  posDateX?: number;
  posDateY?: number;
  minimumPercentage?: number;
  hasMandatoryTest?: boolean;
  minimumGrade?: number;
}

export interface CourseCertificateResponse {
  id?: number;
  guid?: string;
  pdfArchive?: string;
  fontColor?: string;
  fontSize?: number;
  posTitleX?: number;
  posTitleY?: number;
  posDateX?: number;
  posDateY?: number;
  minimumPercentage?: number;
  hasMandatoryTest?: boolean;
  minimumGrade?: number;
}

export interface CourseModuleRequest {
  id?: number;
  courseId?: number;
  moduleId?: number;
  destaqueVitrine?: boolean;
}

export interface CourseModuleResponse {
  id?: number;
  courseId?: number;
  moduleId?: number;
  destaqueVitrine?: boolean;
}

export interface CourseModuleResponsePaginatedResponse {
  success?: boolean;
  message?: string;
  item?: CourseModuleResponse[];
  pagination?: SharedPaginatedJson;
  items?: CourseModuleResponse[];
}

export interface CourseModuleResponseSharedApiResponse {
  success?: boolean;
  message?: string;
  item?: CourseModuleResponse;
}

export interface CourseRequest {
  id?: number;
  title?: string;
  description?: string;
  coverImageUrl?: string;
  thumbnail?: string;
  trophyImage?: string;
  imagem?: string;
  pageTitle?: string;
  metaDescription?: string;
  ordem?: number;
  url?: string;
  duration?: number;
  numberOfModules?: number;
  numberOfLessons?: number;
  numberOfReviews?: number;
  averageRating?: number;
  isActive?: boolean;
  isFeatured?: boolean;
  isHighlight?: boolean;
  isDeleted?: boolean;
  isBasic?: boolean;
  isExtraContent?: boolean;
  updatedBy?: number;
  categoryId?: number;
  publicationStatus?: PublicationStatusEnum;
  difficultyLevel?: DifficultyLevelEnum;
  modules?: ItemDto[];
  jsonContent?: string;
  metadataRelations?: MetadataRelationRequest[];
  isStandalonePurchase?: boolean;
  isMarketingCampaign?: boolean;
  price?: number;
  stock?: number;
  videoThumbnail?: string;
}

export interface CourseResponse {
  id?: number;
  guid?: string;
  guidProduct?: string;
  price?: number;
  stock?: number;
  title?: string;
  description?: string;
  coverImageUrl?: string;
  thumbnail?: string;
  videoThumbnail?: string;
  trophyImage?: string;
  imagem?: string;
  pageTitle?: string;
  url?: string;
  duration?: number;
  durationFormatted?: string;
  numberOfModules?: number;
  numberOfLessons?: number;
  numberOfReviews?: number;
  averageRating?: number;
  isActive?: boolean;
  isHighlight?: boolean;
  updatedBy?: number;
  categoryId?: number;
  categoryName?: string;
  numberOfStudents?: number;
  publicationStatus?: number;
  difficultyLevel?: number;
  publicationStatusName?: string;
  difficultyLevelName?: string;
  modules?: ModulesDetailsResponse[];
  jsonContent?: string;
  metadataRelations?: MetadataRelationResponse[];
  isStandalonePurchase?: boolean;
  isMarketingCampaign?: boolean;
  isAccessGranted?: boolean;
  userCourseResponse?: UserCourseResponse;
  isSubscriptionCourse?: boolean;
  hasOrderPending?: boolean;
  canDownloadCertificate?: boolean;
  orderPendingId?: number;
  lastUserLesson?: UserLessonResponse;
}

export interface CourseResponseSharedApiResponse {
  success?: boolean;
  message?: string;
  item?: CourseResponse;
}

export interface CourseResumeResponse {
  id?: number;
  guid?: string;
  url?: string;
  title?: string;
  description?: string;
  isActive?: boolean;
  numberOfLessons?: number;
}

export interface CourseResumeResponsePaginatedResponse {
  success?: boolean;
  message?: string;
  item?: CourseResumeResponse[];
  pagination?: PaginatedJson;
  items?: CourseResumeResponse[];
}

export interface CourseShortResponse {
  id?: number;
  guid?: string;
  guidProduct?: string;
  stock?: number;
  url?: string;
  title?: string;
  videoThumbnail?: string;
  trophyImage?: string;
  description?: string;
  publicationStatusName?: string;
  publicationStatus?: number;
  difficultyLevelName?: string;
  difficultyLevel?: number;
  numberOfStudents?: number;
  isActive?: boolean;
  isDeleted?: boolean;
  duration?: number;
  durationFormatted?: string;
  modules?: ModulesDetailsResponse[];
  jsonContent?: string;
  isHighlight?: boolean;
  isMarketingCampaign?: boolean;
}

export interface CourseShortResponsePaginatedResponse {
  success?: boolean;
  message?: string;
  item?: CourseShortResponse[];
  pagination?: PaginatedJson;
  items?: CourseShortResponse[];
}

export interface CoursesDetailsResponse {
  id?: number;
  guid?: string;
  name?: string;
}

export interface Create {
  sourceId?: number;
  usuarioId?: number;
  actionTable?: string;
  description?: string;
}

export interface CreateAccountResponse {
  nome: string;
  sobrenome: string;
  cpf: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
  dataNascimento: string;
  genero: string;
  logradouro: string;
  cep: string;
  cidade: string;
  estado: string;
  bairro: string;
  complemento?: string;
  numero: string;
}

export interface CreateAccountResult {
  data?: UserDto;
  status?: number;
  title?: string;
  message?: string;
  validationErrors?: Record<string, KeyString>;
}

export interface CreateAccountShortResponse {
  type?: string;
  phone?: string;
  name?: string;
  cpf?: string;
  isCoursePlatform?: boolean;
  email: string;
  password: string;
  address?: Address;
}

export interface CreateAddressRelationRequest {
  street?: string;
  number?: string;
  complement?: string;
  district?: string;
  city?: string;
  state?: string;
  zipCode?: string;
  title?: string;
}

export interface CreditCardInfoResponse {
  creditCardNumber?: string;
  creditCardBrand?: string;
  creditCardToken?: string;
}

export interface CreditCardUpdateResponse {
  success?: boolean;
  creditCardToken?: string;
  cardBrand?: string;
  cardLastDigits?: string;
  cardMasked?: string;
}

export interface CreditCardUpdateResponsePaginatedResponse {
  success?: boolean;
  message?: string;
  item?: CreditCardUpdateResponse[];
  pagination?: SharedPaginatedJson;
  items?: CreditCardUpdateResponse[];
}

export interface CreditDto {
  providerType?: ProviderType;
  apiKey?: string;
  subApiKey?: string;
  baseUrl?: string;
  subscriptionId?: string;
  holderName?: string;
  number?: string;
  expiryMonth?: string;
  expiryYear?: string;
  ccv?: string;
  remoteIp?: string;
  holderInfoName?: string;
  holderInfoEmail?: string;
  holderInfoCpfCnpj?: string;
  holderInfoPostalCode?: string;
  holderInfoAddressNumber?: string;
  holderInfoPhone?: string;
  holderInfoAddressComplement?: string;
  holderInfoMobilePhone?: string;
}

export interface CursoRequest {
  id?: number;
  ativo?: boolean;
  excluido?: boolean;
  destaque?: boolean;
  ordem?: number;
  dataCriacao?: string;
  dataEdicao?: string;
  titulo?: string;
  subtitulo?: string;
  descricao?: string;
  tags?: string;
  url?: string;
  slug?: string;
  jsonContent?: string;
  categoriaId?: number;
}

export interface CursoResponse {
  id?: number;
  ativo?: boolean;
  excluido?: boolean;
  destaque?: boolean;
  ordem?: number;
  dataCriacao?: string;
  dataEdicao?: string;
  titulo?: string;
  subtitulo?: string;
  descricao?: string;
  tags?: string;
  url?: string;
  slug?: string;
  jsonContent?: string;
  categoriaId?: number;
}

export interface CursoResponsePaginatedResponse {
  success?: boolean;
  message?: string;
  item?: CursoResponse[];
  pagination?: SharedPaginatedJson;
  items?: CursoResponse[];
}

export interface CursoResponseSharedApiResponse {
  success?: boolean;
  message?: string;
  item?: CursoResponse;
}

export interface CustomAttributeData {
  attributeType?: Type;
  constructor?: ConstructorInfo;
  constructorArguments?: CustomAttributeTypedArgument[];
  namedArguments?: CustomAttributeNamedArgument[];
}

export interface CustomAttributeNamedArgument {
  memberInfo?: MemberInfo;
  typedValue?: CustomAttributeTypedArgument;
  memberName?: string;
  isField?: boolean;
}

export interface CustomAttributeTypedArgument {
  argumentType?: Type;
  value?: any;
}

export interface DashboardSummaryResponse {
  totalRevenue?: number;
  revenueGrowthPercentage?: number;
  pendingCount?: number;
  pendingTodayCount?: number;
  occupancy?: number;
  occupancyGrowthPercentage?: number;
  canceledCount?: number;
  canceledRevenue?: number;
  averageInteractions?: number;
  totalInteractions?: number;
}

export interface DataResult {
  token?: string;
}

export interface DayOfWeek {

}

export interface DependsOnResponse {
  entitykey?: string;
}

export interface DepoimentoRequest {
  id?: number;
  ativo?: boolean;
  excluido?: boolean;
  destaque?: boolean;
  ordem?: number;
  dataCriacao?: string;
  dataEdicao?: string;
  titulo?: string;
  subtitulo?: string;
  descricao?: string;
  tags?: string;
  url?: string;
  slug?: string;
  jsonContent?: string;
  categoriaId?: number;
}

export interface DepoimentoResponse {
  id?: number;
  ativo?: boolean;
  excluido?: boolean;
  destaque?: boolean;
  ordem?: number;
  dataCriacao?: string;
  dataEdicao?: string;
  titulo?: string;
  subtitulo?: string;
  descricao?: string;
  tags?: string;
  url?: string;
  slug?: string;
  jsonContent?: string;
  categoriaId?: number;
}

export interface DepoimentoResponsePaginatedResponse {
  success?: boolean;
  message?: string;
  item?: DepoimentoResponse[];
  pagination?: PaginatedJson;
  items?: DepoimentoResponse[];
}

export interface DepoimentoResponseSharedApiResponse {
  success?: boolean;
  message?: string;
  item?: DepoimentoResponse;
}

export interface DifficultyLevelEnum {

}

export interface DirectoryAddress {
  id?: number;
  directoryId?: number;
  street: string;
  number?: string;
  complement?: string;
  neighborhood?: string;
  city?: string;
  state?: string;
  zipCode?: string;
  directory?: DirectoryEntity;
  addressInterestPoints?: AddressInterestPoint[];
}

export interface DirectoryCategory {
  id?: number;
  name: string;
  description?: string;
  typeCategoryId?: number;
  typeCategory?: TypeCategory;
  directoryCategoryRelations?: DirectoryCategoryRelation[];
}

export interface DirectoryCategoryRelation {
  id?: number;
  directoryId?: number;
  directoryCategoryId?: number;
  directory?: DirectoryEntity;
  directoryCategory?: DirectoryCategory;
}

export interface DirectoryCommodity {
  id?: number;
  directoryId?: number;
  commodityId?: number;
  directory?: DirectoryEntity;
  commodity?: Commodity;
}

export interface DirectoryContactInfo {
  id?: number;
  directoryId?: number;
  iconTypeId?: number;
  value: string;
  directory?: DirectoryEntity;
  iconType?: IconType;
}

export interface DirectoryDetail {
  id?: number;
  directoryId?: number;
  description?: string;
  openingHours?: string;
  additionalInfo?: string;
  directory?: DirectoryEntity;
}

export interface DirectoryDto {
  id?: number;
  name?: string;
  categoriaId?: number;
  categoria?: CategoriaResponse;
  description?: string;
  url?: string;
  sku?: string;
  tags?: string;
  priceIndicator?: string;
  priceBRL?: string;
  priceBRLDecimal?: number;
  position?: number;
  isActive?: boolean;
  isDeleted?: boolean;
  isHighlighted?: boolean;
  isOnHold?: boolean;
  hasAccessibility?: boolean;
  entityKey?: string;
  jsonContent?: string;
  createdAt?: string;
  updatedAt?: string;
  guid?: string;
  expiredDate?: string;
  isProduct?: boolean;
  produtoId?: number;
  amount?: number;
  maxCostumer?: number;
  duration?: number;
  productPrice?: number;
  productPromoPrice?: number;
  productPriceParcel?: number;
  productPromoPriceParcel?: number;
  bookingLimitType?: BookingLimitTypeEnum;
  address?: AddressResponse;
  lat?: string;
  lng?: string;
  uf?: string;
  localidade?: string;
  usuarioId?: number;
  guidProduto?: string;
  unity?: string;
  validityInfo?: string;
  productionInfo?: string;
  manufacturingInfo?: string;
}

export interface DirectoryEntity {
  id?: number;
  name: string;
  categoria?: Categoria;
  url?: string;
  sku?: string;
  jsonContent?: string;
  description?: string;
  tags?: string;
  lat?: string;
  lng?: string;
  priceIndicator?: string;
  priceBRL?: number;
  unity?: string;
  position?: number;
  hasAccessibility?: boolean;
  createdAt?: string;
  updatedAt?: string;
  isActive?: boolean;
  isDeleted?: boolean;
  isHighlighted?: boolean;
  isOnHold?: boolean;
  guid?: string;
  logradouro?: string;
  bairro?: string;
  localidade?: string;
  uf?: string;
  complemento?: string;
  numero?: string;
  zipCode?: string;
  entityKey?: string;
  categoriaId?: number;
  usuarioId?: number;
  isProduct?: boolean;
  expiredDate?: string;
  produto?: Produto;
  worksPeriod?: WorkPeriod[];
  schedules?: Schedule[];
  directoryCategoryRelations?: DirectoryCategoryRelation[];
  directoryCommodities?: DirectoryCommodity[];
  directoryDetails?: DirectoryDetail[];
  directoryImages?: DirectoryImage[];
  directoryAddresses?: DirectoryAddress[];
  directoryContactInfos?: DirectoryContactInfo[];
  usuarioDirectories?: UsuarioDirectory[];
  blogs?: Blog[];
  guidProduto?: string;
  boatId?: number;
  boat?: Boat;
  instructorId?: number;
  instructor?: Employee;
}

export interface DirectoryImage {
  id?: number;
  directoryId?: number;
  imageUrl: string;
  description?: string;
  directory?: DirectoryEntity;
}

export interface DirectoryRequest {
  id?: number;
  name?: string;
  categoriaId?: number;
  categoria?: CategoriaResponse;
  description?: string;
  url?: string;
  sku?: string;
  tags?: string;
  priceIndicator?: string;
  priceBRL?: string;
  priceBRLDecimal?: number;
  position?: number;
  isActive?: boolean;
  isDeleted?: boolean;
  isHighlighted?: boolean;
  isOnHold?: boolean;
  hasAccessibility?: boolean;
  entityKey?: string;
  jsonContent?: string;
  createdAt?: string;
  updatedAt?: string;
  guid?: string;
  expiredDate?: string;
  isProduct?: boolean;
  produtoId?: number;
  amount?: number;
  maxCostumer?: number;
  duration?: number;
  productPrice?: number;
  productPromoPrice?: number;
  productPriceParcel?: number;
  productPromoPriceParcel?: number;
  bookingLimitType?: BookingLimitTypeEnum;
  address?: AddressResponse;
  lat?: string;
  lng?: string;
  uf?: string;
  localidade?: string;
  usuarioId?: number;
  guidProduto?: string;
  unity?: string;
  validityInfo?: string;
  productionInfo?: string;
  manufacturingInfo?: string;
  workPeriods?: WorkPeriodDaysRequest;
  metadataGuids?: string[];
  boatId?: number;
  boatRequest?: BoatRequest;
  instructorId?: number;
  instructor?: EmployeeRequest;
  paymentConfigId?: number;
  paymentConfig?: PaymentConfigRequest;
  metadataRelations?: MetadataRelationRequest[];
}

export interface DirectoryResponse {
  id?: number;
  name?: string;
  categoriaId?: number;
  categoria?: CategoriaResponse;
  description?: string;
  url?: string;
  sku?: string;
  tags?: string;
  priceIndicator?: string;
  priceBRL?: string;
  priceBRLDecimal?: number;
  position?: number;
  isActive?: boolean;
  isDeleted?: boolean;
  isHighlighted?: boolean;
  hasAccessibility?: boolean;
  entityKey?: string;
  jsonContent?: string;
  createdAt?: string;
  updatedAt?: string;
  guid?: string;
  expiredDate?: string;
  isProduct?: boolean;
  produtoId?: number;
  amount?: number;
  maxCostumer?: number;
  duration?: number;
  productPrice?: number;
  productPromoPrice?: number;
  productPriceParcel?: number;
  productPromoPriceParcel?: number;
  address?: AddressResponse;
  lat?: string;
  lng?: string;
  uf?: string;
  localidade?: string;
  guidProduto?: string;
  unity?: string;
  validityInfo?: string;
  productionInfo?: string;
  manufacturingInfo?: string;
  entityRelation?: Record<string, Record<string, DynamicEntityGroup>>;
  blogs?: BlogResponse[];
  isOnHold?: boolean;
  usuarioId?: number;
  subscriptionInfo?: DirectorySubscriptionInfoResponse;
  workPeriods?: Record<string, WorkPeriodDayResponse>;
  bookingLimitType?: BookingLimitTypeEnum;
  bookingLimitTypeName?: string;
  files?: MetadataRelationResponse[];
  instructor?: EmployeeResponse;
  boat?: BoatResponse;
  paymentConfig?: PaymentConfigResponse;
  business?: BusinessResponse;
  trophyCourseResponse?: TrophyCourseResponse[];
}

export interface DirectoryResponsePaginatedResponse {
  success?: boolean;
  message?: string;
  item?: DirectoryResponse[];
  pagination?: SharedPaginatedJson;
  items?: DirectoryResponse[];
}

export interface DirectoryResponseSharedApiResponse {
  success?: boolean;
  message?: string;
  item?: DirectoryResponse;
}

export interface DirectorySearchRequest {
  entityKey?: string;
  search?: string;
  createdFrom?: string;
  createdTo?: string;
  orderBy?: string;
  include?: string;
  page?: number;
  pageSize?: number;
  filters?: Record<string, string>;
  sourceFilters?: SharedSourceFilter[];
  target?: string;
  onlyActives?: boolean;
  getIsHistory?: boolean;
  latitude?: string;
  longitude?: string;
  radiusKm?: string;
  url?: string[];
  priceBRLMin?: number;
  priceBRLMax?: number;
  uf?: string;
  localidade?: string;
  destaque?: boolean;
  sourceTable?: string;
  targetTable?: string;
  keys?: string;
  minRating?: number;
  maxRating?: number;
  isOnHold?: boolean;
  usuarioId?: number;
  businessId?: number;
  isExpired?: boolean;
  firstPageHighlight?: boolean;
}

export interface DirectorySubscriptionInfoResponse {
  isActive?: boolean;
  subscriptionPlanId?: number;
  subscriptionPlanName?: string;
  maxStorage?: number;
  subscriptionStatusName?: string;
  subscriptionStatus?: SubscriptionStatusEnum;
  orderStatusName?: string;
}

export interface DirectoryUpdateRequest {
  id?: number;
  name?: string;
  categoriaId?: number;
  categoria?: CategoriaResponse;
  description?: string;
  url?: string;
  sku?: string;
  tags?: string;
  priceIndicator?: string;
  priceBRL?: string;
  priceBRLDecimal?: number;
  position?: number;
  isActive?: boolean;
  isDeleted?: boolean;
  isHighlighted?: boolean;
  isOnHold?: boolean;
  hasAccessibility?: boolean;
  entityKey?: string;
  jsonContent?: string;
  createdAt?: string;
  updatedAt?: string;
  guid?: string;
  expiredDate?: string;
  isProduct?: boolean;
  produtoId?: number;
  amount?: number;
  maxCostumer?: number;
  duration?: number;
  productPrice?: number;
  productPromoPrice?: number;
  productPriceParcel?: number;
  productPromoPriceParcel?: number;
  bookingLimitType?: BookingLimitTypeEnum;
  address?: AddressResponse;
  lat?: string;
  lng?: string;
  uf?: string;
  localidade?: string;
  usuarioId?: number;
  guidProduto?: string;
  unity?: string;
  validityInfo?: string;
  productionInfo?: string;
  manufacturingInfo?: string;
  blogs?: BlogResponse[];
  workPeriods?: WorkPeriodDaysRequest;
  metadataGuids?: string[];
  boatId?: number;
  boat?: BoatRequest;
  instructorId?: number;
  instructor?: EmployeeRequest;
  paymentConfigId?: number;
  paymentConfig?: PaymentConfigRequest;
  metadataRelations?: MetadataRelationRequest[];
}

export interface DiscountDto {
  type?: string;
  value?: number;
  dueDateLimitDays?: number;
}

export interface DiscountStructureResponse {
  fixed?: number;
  percentage?: number;
}

export interface DriveFileCreateRequest {
  folderId: string;
  jsonContent?: string;
}

export interface DriveFileMetadataDTO {
  url?: string;
  fileName?: string;
  fileLength?: number;
  fileType?: string;
  guid?: string;
  isMain?: boolean;
  position?: number;
  createdAt?: string;
}

export interface DriveFileResponse {
  id?: number;
  ativo?: boolean;
  excluido?: boolean;
  destaque?: boolean;
  ordem?: number;
  dataCriacao?: string;
  dataEdicao?: string;
  fileId?: string;
  titulo?: string;
  sizeInBytes?: number;
  contentType?: string;
  jsonContent?: string;
  metadata?: DriveFileMetadataDTO;
}

export interface DriveFileResponseApiResponse {
  success?: boolean;
  message?: string;
  item?: DriveFileResponse;
}

export interface DriveFileUpdateRequest {
  jsonContent?: string;
}

export interface DriveFolderContentsResponse {
  folder?: DriveFolderResponse;
  folders?: DriveFolderResponse[];
  files?: DriveFileResponse[];
}

export interface DriveFolderContentsResponseApiResponse {
  success?: boolean;
  message?: string;
  item?: DriveFolderContentsResponse;
}

export interface DriveFolderCreateRequest {
  jsonContent: string;
  parentFolderId?: string;
  ownerId?: number;
  isPublic?: boolean;
}

export interface DriveFolderResponse {
  id?: number;
  ativo?: boolean;
  excluido?: boolean;
  destaque?: boolean;
  ordem?: number;
  dataCriacao?: string;
  dataEdicao?: string;
  folderId?: string;
  titulo?: string;
  childFolderCount?: number;
  fileCount?: number;
  jsonContent?: string;
  isPublic?: boolean;
}

export interface DriveFolderResponseApiResponse {
  success?: boolean;
  message?: string;
  item?: DriveFolderResponse;
}

export interface DriveFolderResponsePaginatedResponse {
  success?: boolean;
  message?: string;
  item?: DriveFolderResponse[];
  pagination?: PaginatedJson;
  items?: DriveFolderResponse[];
}

export interface DriveFolderUpdateRequest {
  jsonContent?: string;
  newParentFolderId?: string;
  isPublic?: boolean;
}

export interface DrivePermissionRequest {
  usuarioId: number;
  folderId?: string;
  fileId?: string;
  permissionType: DrivePermissionType;
}

export interface DrivePermissionResponse {
  id?: number;
  ativo?: boolean;
  excluido?: boolean;
  destaque?: boolean;
  ordem?: number;
  dataCriacao?: string;
  dataEdicao?: string;
  usuarioId?: number;
  folderId?: string;
  fileId?: string;
  permissionType?: DrivePermissionType;
}

export interface DrivePermissionResponseApiResponse {
  success?: boolean;
  message?: string;
  item?: DrivePermissionResponse;
}

export interface DrivePermissionType {

}

export interface DrivePermissionUserResponse {
  id?: number;
  usuarioId?: number;
  nome?: string;
  avatar?: string;
  permissionType?: DrivePermissionType;
}

export interface DrivePermissionUserResponseListApiResponse {
  success?: boolean;
  message?: string;
  item?: DrivePermissionUserResponse[];
}

export interface DynamicEntityGroup {
  items?: any[];
}

export interface EmailBrevoRequest {
  from?: string;
  to?: string[];
  subject?: string;
  htmlContent?: string;
  provider?: string;
}

export interface EmailRequest {
  provider?: string;
  from?: string;
  to?: string[];
  subject?: string;
  htmlContent?: string;
  metadata?: Record<string, string>;
  clientName?: string;
}

export interface Employee {
  id?: number;
  isActive?: boolean;
  isDeleted?: boolean;
  createdAt?: string;
  updatedAt?: string;
  guid?: string;
  name?: string;
  image?: string;
  document?: string;
}

export interface EmployeeRequest {
  id?: number;
  isActive?: boolean;
  isDeleted?: boolean;
  createdAt?: string;
  updatedAt?: string;
  guid?: string;
  name?: string;
  image?: string;
  document?: string;
  metadataRelations?: MetadataRelationRequest[];
}

export interface EmployeeResponse {
  id?: number;
  isActive?: boolean;
  isDeleted?: boolean;
  createdAt?: string;
  updatedAt?: string;
  guid?: string;
  name?: string;
  image?: string;
  document?: string;
  files?: MetadataRelationResponse[];
}

export interface EntityRelationRequest {
  entityKeySource?: string;
  entityKeyTarget?: string;
  sourceId?: number;
  targetId?: number;
  ativo?: boolean;
  jsonContent?: string;
  titulo?: string;
}

export interface EntityRelationResponse {
  entityKeySource?: string;
  entityKeyTarget?: string;
  sourceId?: number;
  targetId?: number;
  jsonContent?: string;
  titulo?: string;
  id?: number;
  ativo?: boolean;
  excluido?: boolean;
  dataCriacao?: string;
  dataEdicao?: string;
  related?: EntityRelationResponse;
}

export interface EntityRelationResponsePaginatedResponse {
  success?: boolean;
  message?: string;
  item?: EntityRelationResponse[];
  pagination?: PaginatedJson;
  items?: EntityRelationResponse[];
}

export interface EntityRelationResponseSharedApiResponse {
  success?: boolean;
  message?: string;
  item?: EntityRelationResponse;
}

export interface EntityRelationSlotRequest {
  targetId?: string;
  sourceTable?: string;
  targetTable?: string;
  items?: number[];
  entityKey?: string;
}

export interface Equipe {
  id?: number;
  ativo?: boolean;
  excluido?: boolean;
  destaque?: boolean;
  ordem?: number;
  dataCriacao?: string;
  dataEdicao?: string;
  titulo?: string;
  subtitulo?: string;
  descricao?: string;
  tags?: string;
  url?: string;
  slug?: string;
  jsonContent?: string;
  paginaId?: number;
  chave?: string;
  categoriaId?: number;
  categoria?: Categoria;
}

export interface EquipeRequest {
  id?: number;
  ativo?: boolean;
  excluido?: boolean;
  destaque?: boolean;
  ordem?: number;
  dataCriacao?: string;
  dataEdicao?: string;
  titulo?: string;
  subtitulo?: string;
  descricao?: string;
  tags?: string;
  url?: string;
  slug?: string;
  jsonContent?: string;
  categoriaId?: number;
}

export interface EquipeResponse {
  id?: number;
  ativo?: boolean;
  excluido?: boolean;
  destaque?: boolean;
  ordem?: number;
  dataCriacao?: string;
  dataEdicao?: string;
  titulo?: string;
  subtitulo?: string;
  descricao?: string;
  tags?: string;
  url?: string;
  slug?: string;
  jsonContent?: string;
  categoriaId?: number;
}

export interface EquipeResponsePaginatedResponse {
  success?: boolean;
  message?: string;
  item?: EquipeResponse[];
  pagination?: SharedPaginatedJson;
  items?: EquipeResponse[];
}

export interface EquipeResponseSharedApiResponse {
  success?: boolean;
  message?: string;
  item?: EquipeResponse;
}

export interface ErrorKeyString {
  errors?: string[];
}

export interface ErrorResult {
  status?: number;
  title?: string;
  message?: string;
  code?: string;
  validationErrors?: Record<string, ErrorKeyString>;
}

export interface EventAttributes {

}

export interface EventInfo {
  name?: string;
  declaringType?: Type;
  reflectedType?: Type;
  module?: Module;
  customAttributes?: CustomAttributeData[];
  isCollectible?: boolean;
  metadataToken?: number;
  memberType?: MemberTypes;
  attributes?: EventAttributes;
  isSpecialName?: boolean;
  addMethod?: MethodInfo;
  removeMethod?: MethodInfo;
  raiseMethod?: MethodInfo;
  isMulticast?: boolean;
  eventHandlerType?: Type;
}

export interface Exception {
  targetSite?: MethodBase;
  message?: string;
  data?: Record<string, any>;
  innerException?: Exception;
  helpLink?: string;
  source?: string;
  hResult?: number;
  stackTrace?: string;
}

export interface FaqRequest {
  id?: number;
  ativo?: boolean;
  excluido?: boolean;
  destaque?: boolean;
  ordem?: number;
  dataCriacao?: string;
  dataEdicao?: string;
  titulo?: string;
  subtitulo?: string;
  descricao?: string;
  tags?: string;
  url?: string;
  slug?: string;
  jsonContent?: string;
  categoriaId?: number;
}

export interface FaqResponse {
  id?: number;
  ativo?: boolean;
  excluido?: boolean;
  destaque?: boolean;
  ordem?: number;
  dataCriacao?: string;
  dataEdicao?: string;
  titulo?: string;
  subtitulo?: string;
  descricao?: string;
  tags?: string;
  url?: string;
  slug?: string;
  jsonContent?: string;
  categoriaId?: number;
}

export interface FaqResponsePaginatedResponse {
  success?: boolean;
  message?: string;
  item?: FaqResponse[];
  pagination?: PaginatedJson;
  items?: FaqResponse[];
}

export interface FaqResponseSharedApiResponse {
  success?: boolean;
  message?: string;
  item?: FaqResponse;
}

export interface Favorite {
  id?: number;
  description?: string;
  actionTable?: string;
  isActive?: boolean;
  isDeleted?: boolean;
  userFavorites?: UserFavorite[];
}

export interface FavoriteRequest {
  id?: number;
  description?: string;
  actionTable?: string;
}

export interface FavoriteResponse {
  id?: number;
  description?: string;
  actionTable?: string;
}

export interface FavoriteResponsePaginatedResponse {
  success?: boolean;
  message?: string;
  item?: FavoriteResponse[];
  pagination?: PaginatedJson;
  items?: FavoriteResponse[];
}

export interface FavoriteResponseSharedApiResponse {
  success?: boolean;
  message?: string;
  item?: FavoriteResponse;
}

export interface FavoriteTripRequest {
  tripId?: number;
}

export interface FavoriteTripResponse {
  message?: string;
}

export interface FeatureDto {
  name?: string;
  include?: boolean;
}

export interface FeatureRequest {
  id?: number;
  ativo?: boolean;
  excluido?: boolean;
  destaque?: boolean;
  ordem?: number;
  dataCriacao?: string;
  dataEdicao?: string;
  titulo?: string;
  subtitulo?: string;
  descricao?: string;
  tags?: string;
  url?: string;
  slug?: string;
  jsonContent?: string;
  tableName?: string;
  tableValue?: number;
}

export interface FeatureResponse {
  id?: number;
  ativo?: boolean;
  excluido?: boolean;
  destaque?: boolean;
  ordem?: number;
  dataCriacao?: string;
  dataEdicao?: string;
  titulo?: string;
  subtitulo?: string;
  descricao?: string;
  tags?: string;
  url?: string;
  slug?: string;
  jsonContent?: string;
  tableName?: string;
  tableValue?: number;
}

export interface FeatureResponsePaginatedResponse {
  success?: boolean;
  message?: string;
  item?: FeatureResponse[];
  pagination?: SharedPaginatedJson;
  items?: FeatureResponse[];
}

export interface FeatureResponseSharedApiResponse {
  success?: boolean;
  message?: string;
  item?: FeatureResponse;
}

export interface FieldAttributes {

}

export interface FieldInfo {
  name?: string;
  declaringType?: Type;
  reflectedType?: Type;
  module?: Module;
  customAttributes?: CustomAttributeData[];
  isCollectible?: boolean;
  metadataToken?: number;
  memberType?: MemberTypes;
  attributes?: FieldAttributes;
  fieldType?: Type;
  isInitOnly?: boolean;
  isLiteral?: boolean;
  isNotSerialized?: boolean;
  isPinvokeImpl?: boolean;
  isSpecialName?: boolean;
  isStatic?: boolean;
  isAssembly?: boolean;
  isFamily?: boolean;
  isFamilyAndAssembly?: boolean;
  isFamilyOrAssembly?: boolean;
  isPrivate?: boolean;
  isPublic?: boolean;
  isSecurityCritical?: boolean;
  isSecuritySafeCritical?: boolean;
  isSecurityTransparent?: boolean;
  fieldHandle?: RuntimeFieldHandle;
}

export interface FilterItem {
  id?: number;
  name?: string;
  url?: string;
  jsonContent?: string;
}

export interface FilterRequest {
  routes?: string[];
  entityRoutes?: string[];
  onlyActives?: boolean;
}

export interface FilterResponse {
  label?: string;
  entityRoute?: string;
  entityKey?: string;
  component?: string;
  items?: FilterItem[];
}

export interface FineDto {
  value?: number;
  type?: string;
}

export interface ForgotPasswordDto {
  email?: string;
}

export interface FornecedorRequest {
  id?: number;
  ativo?: boolean;
  excluido?: boolean;
  destaque?: boolean;
  ordem?: number;
  dataCriacao?: string;
  dataEdicao?: string;
  titulo?: string;
  subtitulo?: string;
  descricao?: string;
  tags?: string;
  url?: string;
  slug?: string;
  jsonContent?: string;
  razaoSocial?: string;
  nomeFantasia?: string;
  cnpj?: string;
  inscricaoEstadual?: string;
  inscricaoMunicipal?: string;
  cep?: string;
  logradouro?: string;
  numero?: string;
  complemento?: string;
  bairro?: string;
  cidade?: string;
  estado?: string;
  email?: string;
  phone?: string;
}

export interface FornecedorResponse {
  id?: number;
  ativo?: boolean;
  excluido?: boolean;
  destaque?: boolean;
  ordem?: number;
  dataCriacao?: string;
  dataEdicao?: string;
  titulo?: string;
  subtitulo?: string;
  descricao?: string;
  tags?: string;
  url?: string;
  slug?: string;
  jsonContent?: string;
  razaoSocial?: string;
  nomeFantasia?: string;
  cnpj?: string;
  inscricaoEstadual?: string;
  inscricaoMunicipal?: string;
  cep?: string;
  logradouro?: string;
  numero?: string;
  complemento?: string;
  bairro?: string;
  cidade?: string;
  estado?: string;
  email?: string;
  phone?: string;
}

export interface FornecedorResponsePaginatedResponse {
  success?: boolean;
  message?: string;
  item?: FornecedorResponse[];
  pagination?: SharedPaginatedJson;
  items?: FornecedorResponse[];
}

export interface FornecedorResponseSharedApiResponse {
  success?: boolean;
  message?: string;
  item?: FornecedorResponse;
}

export interface ForumRequest {
  id?: number;
  ativo?: boolean;
  excluido?: boolean;
  destaque?: boolean;
  ordem?: number;
  dataCriacao?: string;
  dataEdicao?: string;
  titulo?: string;
  subtitulo?: string;
  descricao?: string;
  tags?: string;
  url?: string;
  slug?: string;
  jsonContent?: string;
  autorId?: number;
}

export interface ForumResponse {
  id?: number;
  ativo?: boolean;
  excluido?: boolean;
  destaque?: boolean;
  ordem?: number;
  dataCriacao?: string;
  dataEdicao?: string;
  titulo?: string;
  subtitulo?: string;
  descricao?: string;
  tags?: string;
  url?: string;
  slug?: string;
  jsonContent?: string;
  autorId?: number;
  autor?: Usuario;
  quantidadeComentarios?: number;
  guid?: string;
}

export interface ForumResponsePaginatedResponse {
  success?: boolean;
  message?: string;
  item?: ForumResponse[];
  pagination?: SharedPaginatedJson;
  items?: ForumResponse[];
}

export interface GenericNodeResponse {
  guid?: string;
  sku?: string;
  preco?: number;
  precoPromo?: number;
  amount?: number;
  destaqueVitrine?: boolean;
  nome?: string;
  thumbnail?: string;
  usuarioId?: number;
}

export interface GenericParameterAttributes {

}

export interface GoogleLoginRequest {
  token?: string;
  type?: string;
  isCoursePlatform?: boolean;
}

export interface GrantAccessRequest {
  usuarioId?: number;
  tableAction?: string;
  tableId?: number;
  accessType?: string;
  grantedBy?: number;
  note?: string;
  endDate?: string;
}

export interface Head {
  pageTitle?: string;
  metaDescription?: string;
  imageOpenGraph?: string;
  headScripts?: string;
}

export interface HierarchyRequest {
  rootTable: string;
  rootId: number;
  allowedEntityKeysByDepth?: string[];
  maxDepth?: number;
}

export interface HostProjectRequest {
  id?: number;
  ativo?: boolean;
  excluido?: boolean;
  destaque?: boolean;
  ordem?: number;
  dataCriacao?: string;
  dataEdicao?: string;
  titulo?: string;
  jsonContent?: string;
  cliente?: string;
  urlPreview?: string;
  urlOficial?: string;
  urlPainelPlesk?: string;
  valorCobrado?: number;
  tipoCobranca?: BillingPeriod;
  dataExpiracaoContrato?: string;
  hostServerId?: number;
}

export interface HostProjectResponse {
  id?: number;
  ativo?: boolean;
  excluido?: boolean;
  destaque?: boolean;
  ordem?: number;
  dataCriacao?: string;
  dataEdicao?: string;
  titulo?: string;
  jsonContent?: string;
  cliente?: string;
  urlPreview?: string;
  urlOficial?: string;
  urlPainelPlesk?: string;
  valorCobrado?: number;
  tipoCobranca?: BillingPeriod;
  dataExpiracaoContrato?: string;
  hostServerId?: number;
  hostServer?: HostServerResponse;
}

export interface HostProjectResponsePaginatedResponse {
  success?: boolean;
  message?: string;
  item?: HostProjectResponse[];
  pagination?: PaginatedJson;
  items?: HostProjectResponse[];
}

export interface HostProjectResponseSharedApiResponse {
  success?: boolean;
  message?: string;
  item?: HostProjectResponse;
}

export interface HostServerRequest {
  id?: number;
  ativo?: boolean;
  excluido?: boolean;
  destaque?: boolean;
  ordem?: number;
  dataCriacao?: string;
  dataEdicao?: string;
  titulo?: string;
  jsonContent?: string;
  urlPainel?: string;
  login?: string;
  emailAssociado?: string;
  custo?: number;
  tipoCobranca?: BillingPeriod;
  dataExpiracao?: string;
  observacoes?: string;
}

export interface HostServerResponse {
  id?: number;
  ativo?: boolean;
  excluido?: boolean;
  destaque?: boolean;
  ordem?: number;
  dataCriacao?: string;
  dataEdicao?: string;
  titulo?: string;
  jsonContent?: string;
  urlPainel?: string;
  login?: string;
  emailAssociado?: string;
  custo?: number;
  tipoCobranca?: BillingPeriod;
  dataExpiracao?: string;
  observacoes?: string;
  projetos?: HostProjectResponse[];
}

export interface HostServerResponsePaginatedResponse {
  success?: boolean;
  message?: string;
  item?: HostServerResponse[];
  pagination?: PaginatedJson;
  items?: HostServerResponse[];
}

export interface HostServerResponseSharedApiResponse {
  success?: boolean;
  message?: string;
  item?: HostServerResponse;
}

export interface ICustomAttributeProvider {

}

export interface IconType {
  id?: number;
  name: string;
  iconUrl?: string;
}

export interface InfractionTotalResponse {
  userId?: number;
  userName?: string;
  totalPoints?: number;
}

export interface InfractionTotalResponsePaginatedResponse {
  success?: boolean;
  message?: string;
  item?: InfractionTotalResponse[];
  pagination?: PaginatedJson;
  items?: InfractionTotalResponse[];
}

export interface InfractionUserCreateOrUpdateRequest {
  userId?: number;
  infractionId?: number;
}

export interface InfractionUserResponse {
  id?: number;
  infractionId?: number;
  infractionName?: string;
  point?: number;
  userId?: number;
  createdAt?: string;
}

export interface InfractionUserResponseApiResponse {
  success?: boolean;
  message?: string;
  item?: InfractionUserResponse;
}

export interface InfractionUserResponseListApiResponse {
  success?: boolean;
  message?: string;
  item?: InfractionUserResponse[];
}

export interface InfractionUserResponsePaginatedResponse {
  success?: boolean;
  message?: string;
  item?: InfractionUserResponse[];
  pagination?: PaginatedJson;
  items?: InfractionUserResponse[];
}

export interface InstallmentDetailResponse {
  numberInstallments?: number;
  value?: number;
  valueFormatted?: string;
}

export interface InstallmentFeePreviewResponse {
  total?: number;
  grossValue?: number;
  gatewayFee?: number;
  fee?: number;
  platformCommission?: number;
  netValue?: number;
}

export interface InstallmentsResponse {
  numberInstallments?: number;
  maxNumberInstallments?: number;
  fee?: number;
  feeFormatted?: string;
  feePerInstallment?: number;
  feePerInstallmentFormatted?: string;
  installmentValue?: number;
  installmentValueFormatted?: string;
}

export interface Int32ApiResponse {
  success?: boolean;
  message?: string;
  item?: number;
}

export interface IntPtr {

}

export interface InteractionBusinessDto {
  id?: number;
  rating?: number;
  comment?: string;
  postedDate?: string;
  name?: string;
  description?: string;
  directoryImage?: string;
  userImage?: string;
  directoryName?: string;
}

export interface InteractionBusinessDtoSharedApiResponse {
  success?: boolean;
  message?: string;
  item?: InteractionBusinessDto;
}

export interface InteractionCategoryRatingRequest {
  categoryName?: string;
  rating?: number;
}

export interface InteractionCategoryRatingResponse {
  categoryName?: string;
  rating?: number;
}

export interface InteractionConfigRequest {
  sourceTable?: string;
  entityKey?: string;
  enableReview?: boolean;
  enableComment?: boolean;
  enableReplies?: boolean;
  enableReaction?: boolean;
  allowedReactions?: string;
  showCategories?: boolean;
  categories?: string;
  autoApprove?: boolean;
  bannedWords?: string;
}

export interface InteractionConfigResponse {
  id?: number;
  guid?: string;
  sourceTable?: string;
  entityKey?: string;
  enableReview?: boolean;
  enableComment?: boolean;
  enableReplies?: boolean;
  enableReaction?: boolean;
  allowedReactions?: string;
  showCategories?: boolean;
  categories?: string;
  bannedWords?: string;
  autoApprove?: boolean;
}

export interface InteractionConfigResponsePaginatedResponse {
  success?: boolean;
  message?: string;
  item?: InteractionConfigResponse[];
  pagination?: PaginatedJson;
  items?: InteractionConfigResponse[];
}

export interface InteractionConfigResponseSharedApiResponse {
  success?: boolean;
  message?: string;
  item?: InteractionConfigResponse;
}

export interface InteractionDetailResponse {
  rate?: RateInteraction;
  items?: InteractionItemResponse[];
  reactions?: InteractionReactionResponse[];
}

export interface InteractionDetailResponseSharedApiResponse {
  success?: boolean;
  message?: string;
  item?: InteractionDetailResponse;
}

export interface InteractionHeaderDto {
  averageRating?: number;
  totalInteraction?: number;
  ratingFive?: number;
  ratingFivePercentage?: number;
  ratingFour?: number;
  ratingFourPercentage?: number;
  ratingThreeOrLess?: number;
  ratingThreeOrLessPercentage?: number;
}

export interface InteractionHeaderDtoSharedApiResponse {
  success?: boolean;
  message?: string;
  item?: InteractionHeaderDto;
}

export interface InteractionItemRequest {
  interactionConfigGUID?: string;
  sourceGUID?: string;
  sourceTable?: string;
  sourceId?: number;
  parentId?: number;
  userId?: number;
  phone?: string;
  isReview?: boolean;
  rating?: number;
  comment?: string;
  interactionItemId?: number;
  interactionConfigId?: number;
  categories?: InteractionCategoryRatingRequest[];
}

export interface InteractionItemResponse {
  id?: number;
  guid?: string;
  sourceTable?: string;
  sourceId?: number;
  parentId?: number;
  userId?: number;
  userName?: string;
  phone?: string;
  isReview?: boolean;
  rating?: number;
  comment?: string;
  createdAt?: string;
  status?: string;
  interactionItemId?: number;
  interactionConfigId?: number;
  categories?: InteractionCategoryRatingResponse[];
}

export interface InteractionItemResponseApiResponse {
  success?: boolean;
  message?: string;
  item?: InteractionItemResponse;
}

export interface InteractionItemResponsePaginatedResponse {
  success?: boolean;
  message?: string;
  item?: InteractionItemResponse[];
  pagination?: PaginatedJson;
  items?: InteractionItemResponse[];
}

export interface InteractionReactionRequest {
  sourceTable?: string;
  sourceId?: number;
  userId?: number;
  reactionType?: string;
}

export interface InteractionReactionResponse {
  reactionType?: string;
  count?: number;
  id?: number;
}

export interface InteractionReactionResponseApiResponse {
  success?: boolean;
  message?: string;
  item?: InteractionReactionResponse;
}

export interface InterestDto {
  value?: number;
}

export interface Item {
  id?: number;
  ordem?: number;
  titulo?: string;
  subtitulo?: string;
  thumbnail?: string;
  imagem?: string;
  ref?: string;
  pageTitle?: string;
  metaDescription?: string;
  imageOpenGraph?: string;
  headScripts?: string;
  bodyScripts?: string;
  groupPagina?: string;
  imagemAlt?: string;
  thumbnailAlt?: string;
  imagemMobile?: string;
  arquivo?: string;
  url?: string;
  tags?: string;
  destaque?: boolean;
  datas?: string;
  menu?: boolean;
  data?: string;
  dataCriacao?: string;
  link?: string;
  descricao?: string;
  dataCadastro?: string;
  fields?: Record<string, any>;
  imagens?: Item[];
  items?: Item[];
  chave?: string;
}

export interface ItemDto {
  id?: number;
}

export interface JobOpportunity {
  id?: number;
  ativo?: boolean;
  excluido?: boolean;
  destaque?: boolean;
  ordem?: number;
  dataCriacao?: string;
  dataEdicao?: string;
  titulo?: string;
  subtitulo?: string;
  descricao?: string;
  tags?: string;
  url?: string;
  slug?: string;
  jsonContent?: string;
  salario?: number;
  experiencia?: number;
  tempoExperiencia?: string;
  presencial?: boolean;
  homeOffice?: boolean;
  hibrido?: boolean;
  clt?: boolean;
  pj?: boolean;
  localidade?: string;
  uf?: string;
  telefone?: string;
  email?: string;
  beneficios?: string;
  cargoId?: number;
  cargo?: Cargo;
  lojaId?: number;
  loja?: Loja;
  setorId?: number;
  setor?: Setor;
  status?: Status;
  statusId?: number;
  jobOpportunityXCandidato?: JobOpportunityXCandidato[];
  isHistory?: boolean;
}

export interface JobOpportunityRequest {
  id?: number;
  ativo?: boolean;
  excluido?: boolean;
  destaque?: boolean;
  ordem?: number;
  dataCriacao?: string;
  dataEdicao?: string;
  titulo?: string;
  subtitulo?: string;
  descricao?: string;
  tags?: string;
  url?: string;
  slug?: string;
  jsonContent?: string;
  salario?: number;
  experiencia?: number;
  tempoExperiencia?: string;
  presencial?: boolean;
  homeOffice?: boolean;
  hibrido?: boolean;
  clt?: boolean;
  pj?: boolean;
  localidade?: string;
  uf?: string;
  telefone?: string;
  email?: string;
  beneficios?: string;
  setorId?: number;
  setor?: string;
  cargoId?: number;
  cargo?: string;
  lojaId?: number;
  loja?: string;
  statusId?: number;
  status?: string;
}

export interface JobOpportunityResponse {
  id?: number;
  ativo?: boolean;
  excluido?: boolean;
  destaque?: boolean;
  ordem?: number;
  dataCriacao?: string;
  dataEdicao?: string;
  titulo?: string;
  subtitulo?: string;
  descricao?: string;
  tags?: string;
  url?: string;
  slug?: string;
  jsonContent?: string;
  salario?: number;
  experiencia?: number;
  tempoExperiencia?: string;
  presencial?: boolean;
  homeOffice?: boolean;
  hibrido?: boolean;
  clt?: boolean;
  pj?: boolean;
  localidade?: string;
  uf?: string;
  telefone?: string;
  email?: string;
  beneficios?: string;
  setorId?: number;
  setor?: string;
  cargoId?: number;
  cargo?: string;
  lojaId?: number;
  loja?: string;
  statusId?: number;
  status?: string;
}

export interface JobOpportunityResponsePaginatedResponse {
  success?: boolean;
  message?: string;
  item?: JobOpportunityResponse[];
  pagination?: SharedPaginatedJson;
  items?: JobOpportunityResponse[];
}

export interface JobOpportunityResponseSharedApiResponse {
  success?: boolean;
  message?: string;
  item?: JobOpportunityResponse;
}

export interface JobOpportunityXCandidato {
  id?: number;
  ativo?: boolean;
  excluido?: boolean;
  destaque?: boolean;
  ordem?: number;
  dataCriacao?: string;
  dataEdicao?: string;
  titulo?: string;
  subtitulo?: string;
  descricao?: string;
  tags?: string;
  url?: string;
  slug?: string;
  jsonContent?: string;
  candidatoId?: number;
  candidato?: Candidato;
  jobOpportunityId?: number;
  jobOpportunity?: JobOpportunity;
  statusId?: number;
  status?: Status;
  mensagem?: string;
  curriculum?: string;
  guidUrl?: string;
}

export interface KeyString {
  errors?: string[];
}

export interface LayoutKind {

}

export interface LessonRequest {
  id?: number;
  moduleId?: number;
  title?: string;
  contentUrl?: string;
  thumbnail?: string;
  imagem?: string;
  pageTitle?: string;
  metaDescription?: string;
  duration?: number;
  order?: number;
  ordem?: number;
  isActive?: boolean;
  isDeleted?: boolean;
  url?: string;
  content?: string;
  description?: string;
  isFeatured?: boolean;
  updatedBy?: number;
  status?: PublicationStatusEnum;
  lessonType?: LessonTypeEnum;
  videoSource?: VideoSourceEnum;
  difficultyLevel?: DifficultyLevelEnum;
  jsonContent?: string;
  teacherComment?: string;
  modules?: ItemDto[];
  metadataRelations?: MetadataRelationRequest[];
}

export interface LessonResponse {
  id?: number;
  moduleId?: number;
  guid?: string;
  title?: string;
  contentUrl?: string;
  thumbnail?: string;
  imagem?: string;
  pageTitle?: string;
  metaDescription?: string;
  duration?: number;
  durationFormatted?: string;
  order?: number;
  ordem?: number;
  isActive?: boolean;
  isDeleted?: boolean;
  updatedAt?: string;
  url?: string;
  content?: string;
  description?: string;
  isFeatured?: boolean;
  updatedBy?: number;
  modules?: ModulesDetailsResponse[];
  viewsCount?: number;
  status?: PublicationStatusEnum;
  statusName?: string;
  lessonType?: LessonTypeEnum;
  lessonTypeName?: string;
  videoSource?: VideoSourceEnum;
  videoSourceName?: string;
  difficultyLevelName?: string;
  difficultyLevel?: DifficultyLevelEnum;
  teacherComment?: string;
  jsonContent?: string;
  metadataRelations?: MetadataRelationResponse[];
  isAccessGranted?: boolean;
  userLessonResponse?: UserLessonResponse;
}

export interface LessonResponseListSharedApiResponse {
  success?: boolean;
  message?: string;
  item?: LessonResponse[];
}

export interface LessonResponsePaginatedResponse {
  success?: boolean;
  message?: string;
  item?: LessonResponse[];
  pagination?: PaginatedJson;
  items?: LessonResponse[];
}

export interface LessonResponseSharedApiResponse {
  success?: boolean;
  message?: string;
  item?: LessonResponse;
}

export interface LessonShortResponse {
  id?: number;
  guid?: string;
  title?: string;
  lessonType?: LessonTypeEnum;
  lessonTypeName?: string;
  duration?: number;
  durationFormatted?: string;
  description?: string;
  isActive?: boolean;
  isDeleted?: boolean;
  status?: PublicationStatusEnum;
  statusName?: string;
  jsonContent?: string;
  updatedAt?: string;
  numberOfViews?: number;
  videoSource?: VideoSourceEnum;
  videoSourceName?: string;
  modules?: string[];
  difficultyLevelName?: string;
  difficultyLevel?: DifficultyLevelEnum;
  isAccessGranted?: boolean;
}

export interface LessonShortResponsePaginatedResponse {
  success?: boolean;
  message?: string;
  item?: LessonShortResponse[];
  pagination?: PaginatedJson;
  items?: LessonShortResponse[];
}

export interface LessonTypeEnum {

}

export interface LessonsDetailsResponse {
  id?: number;
  guid?: string;
  name?: string;
}

export interface LoginResult {
  data?: DataResult;
}

export interface Loja {
  id?: number;
  ativo?: boolean;
  excluido?: boolean;
  destaque?: boolean;
  ordem?: number;
  dataCriacao?: string;
  dataEdicao?: string;
  titulo?: string;
  subtitulo?: string;
  descricao?: string;
  tags?: string;
  url?: string;
  slug?: string;
  jsonContent?: string;
  categoriaId?: number;
  categoria?: Categoria;
  jobsOpportunity?: JobOpportunity[];
  logradouro?: string;
  localidade?: string;
  uf?: string;
  zipCode?: string;
  bairro?: string;
  telefone?: string;
  celular?: string;
  latitude?: string;
  longitude?: string;
  numero?: string;
  complemento?: string;
  lojaXUsuario?: LojaXUsuario[];
}

export interface LojaRequest {
  id?: number;
  ativo?: boolean;
  excluido?: boolean;
  destaque?: boolean;
  ordem?: number;
  dataCriacao?: string;
  dataEdicao?: string;
  titulo?: string;
  subtitulo?: string;
  descricao?: string;
  tags?: string;
  url?: string;
  slug?: string;
  jsonContent?: string;
  latitude?: string;
  longitude?: string;
  logradouro?: string;
  bairro?: string;
  localidade?: string;
  uf?: string;
  complemento?: string;
  numero?: string;
  zipCode?: string;
  address?: AddressResponse;
  categoriaId?: number;
  telefone?: string;
  celular?: string;
  categoria?: string;
}

export interface LojaResponse {
  id?: number;
  ativo?: boolean;
  excluido?: boolean;
  destaque?: boolean;
  ordem?: number;
  dataCriacao?: string;
  dataEdicao?: string;
  titulo?: string;
  subtitulo?: string;
  descricao?: string;
  tags?: string;
  url?: string;
  slug?: string;
  jsonContent?: string;
  latitude?: string;
  longitude?: string;
  logradouro?: string;
  bairro?: string;
  localidade?: string;
  uf?: string;
  complemento?: string;
  numero?: string;
  zipCode?: string;
  address?: AddressResponse;
  categoriaId?: number;
  telefone?: string;
  celular?: string;
  categoria?: string;
}

export interface LojaResponsePaginatedResponse {
  success?: boolean;
  message?: string;
  item?: LojaResponse[];
  pagination?: SharedPaginatedJson;
  items?: LojaResponse[];
}

export interface LojaResponseSharedApiResponse {
  success?: boolean;
  message?: string;
  item?: LojaResponse;
}

export interface LojaXUsuario {
  id?: number;
  ativo?: boolean;
  excluido?: boolean;
  destaque?: boolean;
  ordem?: number;
  dataCriacao?: string;
  dataEdicao?: string;
  titulo?: string;
  subtitulo?: string;
  descricao?: string;
  tags?: string;
  url?: string;
  slug?: string;
  jsonContent?: string;
  lojaId?: number;
  loja?: Loja;
  usuarioId?: number;
  usuario?: Usuario;
}

export interface LojasResponse {
  titulo?: string;
  id?: number;
}

export interface MarcaRequest {
  id?: number;
  ativo?: boolean;
  excluido?: boolean;
  destaque?: boolean;
  ordem?: number;
  dataCriacao?: string;
  dataEdicao?: string;
  titulo?: string;
  subtitulo?: string;
  descricao?: string;
  tags?: string;
  url?: string;
  slug?: string;
  jsonContent?: string;
  categoriaId?: number;
}

export interface MarcaResponse {
  id?: number;
  ativo?: boolean;
  excluido?: boolean;
  destaque?: boolean;
  ordem?: number;
  dataCriacao?: string;
  dataEdicao?: string;
  titulo?: string;
  subtitulo?: string;
  descricao?: string;
  tags?: string;
  url?: string;
  slug?: string;
  jsonContent?: string;
  categoriaId?: number;
}

export interface MarcaResponsePaginatedResponse {
  success?: boolean;
  message?: string;
  item?: MarcaResponse[];
  pagination?: PaginatedJson;
  items?: MarcaResponse[];
}

export interface MarcaResponseSharedApiResponse {
  success?: boolean;
  message?: string;
  item?: MarcaResponse;
}

export interface MemberInfo {
  memberType?: MemberTypes;
  name?: string;
  declaringType?: Type;
  reflectedType?: Type;
  module?: Module;
  customAttributes?: CustomAttributeData[];
  isCollectible?: boolean;
  metadataToken?: number;
}

export interface MemberTypes {

}

export interface MessageChatResponse {
  message?: string;
  isChatAnswer?: boolean;
  time?: string;
}

export interface MetaDataChildDto {
  entityId?: string;
  entityType?: string;
  position?: number;
  id?: string;
  fileType?: string;
  url?: string;
  title?: string;
  length?: string;
}

export interface MetadataDto {
  position?: number;
  id?: string;
  fileType?: string;
  url?: string;
  title?: string;
  length?: string;
  mobile?: MetaDataChildDto[];
}

export interface MetadataRelationRequest {
  category?: string;
  metadataId?: string;
}

export interface MetadataRelationResponse {
  category?: string;
  actionTable?: string;
  actionSourceId?: number;
  metadataId?: string;
  id?: number;
  guid?: string;
  metadata?: MetadataDto;
}

export interface MetadataRelationResponsePaginatedResponse {
  success?: boolean;
  message?: string;
  item?: MetadataRelationResponse[];
  pagination?: SharedPaginatedJson;
  items?: MetadataRelationResponse[];
}

export interface MethodAttributes {

}

export interface MethodBase {
  memberType?: MemberTypes;
  name?: string;
  declaringType?: Type;
  reflectedType?: Type;
  module?: Module;
  customAttributes?: CustomAttributeData[];
  isCollectible?: boolean;
  metadataToken?: number;
  attributes?: MethodAttributes;
  methodImplementationFlags?: MethodImplAttributes;
  callingConvention?: CallingConventions;
  isAbstract?: boolean;
  isConstructor?: boolean;
  isFinal?: boolean;
  isHideBySig?: boolean;
  isSpecialName?: boolean;
  isStatic?: boolean;
  isVirtual?: boolean;
  isAssembly?: boolean;
  isFamily?: boolean;
  isFamilyAndAssembly?: boolean;
  isFamilyOrAssembly?: boolean;
  isPrivate?: boolean;
  isPublic?: boolean;
  isConstructedGenericMethod?: boolean;
  isGenericMethod?: boolean;
  isGenericMethodDefinition?: boolean;
  containsGenericParameters?: boolean;
  methodHandle?: RuntimeMethodHandle;
  isSecurityCritical?: boolean;
  isSecuritySafeCritical?: boolean;
  isSecurityTransparent?: boolean;
}

export interface MethodImplAttributes {

}

export interface MethodInfo {
  name?: string;
  declaringType?: Type;
  reflectedType?: Type;
  module?: Module;
  customAttributes?: CustomAttributeData[];
  isCollectible?: boolean;
  metadataToken?: number;
  attributes?: MethodAttributes;
  methodImplementationFlags?: MethodImplAttributes;
  callingConvention?: CallingConventions;
  isAbstract?: boolean;
  isConstructor?: boolean;
  isFinal?: boolean;
  isHideBySig?: boolean;
  isSpecialName?: boolean;
  isStatic?: boolean;
  isVirtual?: boolean;
  isAssembly?: boolean;
  isFamily?: boolean;
  isFamilyAndAssembly?: boolean;
  isFamilyOrAssembly?: boolean;
  isPrivate?: boolean;
  isPublic?: boolean;
  isConstructedGenericMethod?: boolean;
  isGenericMethod?: boolean;
  isGenericMethodDefinition?: boolean;
  containsGenericParameters?: boolean;
  methodHandle?: RuntimeMethodHandle;
  isSecurityCritical?: boolean;
  isSecuritySafeCritical?: boolean;
  isSecurityTransparent?: boolean;
  memberType?: MemberTypes;
  returnParameter?: ParameterInfo;
  returnType?: Type;
  returnTypeCustomAttributes?: ICustomAttributeProvider;
}

export interface Module {
  assembly?: Assembly;
  fullyQualifiedName?: string;
  name?: string;
  mdStreamVersion?: number;
  moduleVersionId?: string;
  scopeName?: string;
  moduleHandle?: ModuleHandle;
  customAttributes?: CustomAttributeData[];
  metadataToken?: number;
}

export interface ModuleHandle {
  mdStreamVersion?: number;
}

export interface ModuleLessonRequest {
  id?: number;
  moduleId?: number;
  lessonId?: number;
  order?: number;
}

export interface ModuleLessonResponse {
  id?: number;
  courseId?: number;
  moduleId?: number;
  lessonId?: number;
  order?: number;
}

export interface ModuleLessonResponsePaginatedResponse {
  success?: boolean;
  message?: string;
  item?: ModuleLessonResponse[];
  pagination?: SharedPaginatedJson;
  items?: ModuleLessonResponse[];
}

export interface ModuleLessonResponseSharedApiResponse {
  success?: boolean;
  message?: string;
  item?: ModuleLessonResponse;
}

export interface ModuleRequest {
  id?: number;
  courseId?: number;
  title?: string;
  description?: string;
  coverImageUrl?: string;
  thumbnail?: string;
  imagem?: string;
  pageTitle?: string;
  metaDescription?: string;
  url?: string;
  weight?: number;
  duration?: number;
  numberOfLessons?: number;
  order?: number;
  ordem?: number;
  updatedBy?: number;
  frequency?: number;
  isActive?: boolean;
  moduleTypeId?: number;
  publicationStatus?: PublicationStatusEnum;
  difficultyLevel?: DifficultyLevelEnum;
  lessons?: ItemDto[];
  jsonContent?: string;
  metadataRelations?: MetadataRelationRequest[];
}

export interface ModuleResponse {
  id?: number;
  courseId?: number;
  guid?: string;
  title?: string;
  description?: string;
  coverImageUrl?: string;
  thumbnail?: string;
  imagem?: string;
  url?: string;
  duration?: number;
  numberOfLessons?: number;
  updatedBy?: number;
  frequency?: number;
  moduleTypeId?: number;
  publicationStatus?: number;
  difficultyLevel?: number;
  publicationStatusName?: string;
  difficultyLevelName?: string;
  lessons?: LessonsDetailsResponse[];
  courses?: CoursesDetailsResponse[];
  durationFormatted?: string;
  jsonContent?: string;
  isActive?: boolean;
  metadataRelations?: MetadataRelationResponse[];
}

export interface ModuleResponsePaginatedResponse {
  success?: boolean;
  message?: string;
  item?: ModuleResponse[];
  pagination?: PaginatedJson;
  items?: ModuleResponse[];
}

export interface ModuleResponseSharedApiResponse {
  success?: boolean;
  message?: string;
  item?: ModuleResponse;
}

export interface ModuleShortResponse {
  id?: number;
  guid?: string;
  url?: string;
  title?: string;
  description?: string;
  duration?: number;
  durationFormatted?: string;
  numberOfLessons?: number;
  isActive?: boolean;
  isDeleted?: boolean;
  publicationStatus?: number;
  difficultyLevel?: number;
  publicationStatusName?: string;
  difficultyLevelName?: string;
  jsonContent?: string;
}

export interface ModuleShortResponsePaginatedResponse {
  success?: boolean;
  message?: string;
  item?: ModuleShortResponse[];
  pagination?: PaginatedJson;
  items?: ModuleShortResponse[];
}

export interface ModulesDetailsResponse {
  id?: number;
  guid?: string;
  name?: string;
}

export interface MyEvaluationResponseDto {
  type?: string;
  id?: number;
  title?: string;
  userName?: string;
  managerName?: string;
  hasResponded?: boolean;
  submittedAt?: string;
  startDateUtc?: string;
  endDateUtc?: string;
}

export interface MyEvaluationResponseDtoPaginatedResponse {
  success?: boolean;
  message?: string;
  item?: MyEvaluationResponseDto[];
  pagination?: PaginatedJson;
  items?: MyEvaluationResponseDto[];
}

export interface NoticiaRequest {
  id?: number;
  ativo?: boolean;
  excluido?: boolean;
  destaque?: boolean;
  ordem?: number;
  dataCriacao?: string;
  dataEdicao?: string;
  titulo?: string;
  subtitulo?: string;
  descricao?: string;
  tags?: string;
  url?: string;
  slug?: string;
  jsonContent?: string;
  categoriaId?: number;
}

export interface NoticiaResponse {
  id?: number;
  ativo?: boolean;
  excluido?: boolean;
  destaque?: boolean;
  ordem?: number;
  dataCriacao?: string;
  dataEdicao?: string;
  titulo?: string;
  subtitulo?: string;
  descricao?: string;
  tags?: string;
  url?: string;
  slug?: string;
  jsonContent?: string;
  categoriaId?: number;
}

export interface NoticiaResponsePaginatedResponse {
  success?: boolean;
  message?: string;
  item?: NoticiaResponse[];
  pagination?: PaginatedJson;
  items?: NoticiaResponse[];
}

export interface NoticiaResponseSharedApiResponse {
  success?: boolean;
  message?: string;
  item?: NoticiaResponse;
}

export interface ObjectSharedApiResponse {
  success?: boolean;
  message?: string;
  item?: any;
}

export interface ObjetoRequest {
  id?: number;
  ativo?: boolean;
  excluido?: boolean;
  destaque?: boolean;
  ordem?: number;
  dataCriacao?: string;
  dataEdicao?: string;
  titulo?: string;
  subtitulo?: string;
  descricao?: string;
  tags?: string;
  url?: string;
  slug?: string;
  jsonContent?: string;
  categoriaId?: number;
}

export interface ObjetoResponse {
  id?: number;
  ativo?: boolean;
  excluido?: boolean;
  destaque?: boolean;
  ordem?: number;
  dataCriacao?: string;
  dataEdicao?: string;
  titulo?: string;
  subtitulo?: string;
  descricao?: string;
  tags?: string;
  url?: string;
  slug?: string;
  jsonContent?: string;
  categoriaId?: number;
}

export interface ObjetoResponsePaginatedResponse {
  success?: boolean;
  message?: string;
  item?: ObjetoResponse[];
  pagination?: SharedPaginatedJson;
  items?: ObjetoResponse[];
}

export interface ObjetoResponseSharedApiResponse {
  success?: boolean;
  message?: string;
  item?: ObjetoResponse;
}

export interface Order {
  id?: number;
  usuarioId?: number;
  usuario?: Usuario;
  status?: OrderStatusEnum;
  total?: number;
  createdAt?: string;
  items?: OrderItem[];
  cartGuid?: string;
  orderNumber?: string;
  paymentProviderId?: string;
  creditCardNumber?: string;
  creditCardBrand?: string;
  paymentType?: string;
  splits?: OrderSplit[];
  dueDate?: string;
  addressId?: number;
  address?: OrderAddress;
  pixQrCode?: string;
  pixQrCodeImage?: string;
  isDelivery?: boolean;
}

export interface OrderAddress {
  id?: number;
  street?: string;
  number?: string;
  postalCode?: string;
  city?: string;
  state?: string;
  county?: string;
  complement?: string;
}

export interface OrderByCartCheckoutRequest {
  checkout?: CheckoutDto;
  cartOrder?: OrderByCartRequest;
  couponCode?: string;
  isBonus?: boolean;
  participants?: ParticipantRequest[];
  schedule?: ScheduleRequestDto;
  finalValueCalculated?: number;
  addressId?: number;
  isDelivery?: boolean;
  freight?: number;
}

export interface OrderByCartRequest {
  usuarioId?: number;
  cartGuid?: string;
  couponId?: number;
  couponDiscount?: number;
}

export interface OrderItem {
  id?: number;
  orderId?: number;
  produtoId?: number;
  qty?: number;
  isBonus?: boolean;
  order?: Order;
  produto?: Produto;
}

export interface OrderItemDto {
  qty?: number;
  isBonus?: boolean;
  orderId?: number;
  productId?: number;
  productName?: string;
  price?: number;
  image?: string;
  participants?: ParticipantDto[];
}

export interface OrderItemDtoUserMe {
  qty?: number;
  isBonus?: boolean;
  orderId?: number;
  productId?: number;
  productName?: string;
  price?: number;
  image?: string;
}

export interface OrderResponse {
  id?: number;
  status?: string;
  statusNumber?: OrderStatusEnum;
  total?: number;
  subTotal?: number;
  createdAt?: string;
  dueDate?: string;
  items?: OrderItemDto[];
  usuario?: UsuarioDto;
  paymentType?: string;
  orderNumber?: string;
  creditCardNumber?: string;
  creditCardBrand?: string;
  paymentProviderId?: string;
}

export interface OrderResponsePaginatedResponse {
  success?: boolean;
  message?: string;
  item?: OrderResponse[];
  pagination?: SharedPaginatedJson;
  items?: OrderResponse[];
}

export interface OrderResponseUserMe {
  id?: number;
  status?: string;
  statusNumber?: OrderStatusEnum;
  total?: number;
  subTotal?: number;
  createdAt?: string;
  dueDate?: string;
  items?: OrderItemDtoUserMe[];
  paymentType?: string;
  orderNumber?: string;
  creditCardNumber?: string;
  creditCardBrand?: string;
  paymentProviderId?: string;
}

export interface OrderResumeDto {
  orderId?: number;
  orderNumber?: string;
  status?: string;
  createdAt?: string;
  scheduleDate?: string;
  total?: number;
  paymentType?: string;
  buyer?: string;
  products?: string[];
  participants?: ParticipantResumeDto[];
}

export interface OrderSplit {
  id?: number;
  orderId?: number;
  order?: Order;
  walletId?: string;
  percentualValue?: number;
  fixedValue?: number;
}

export interface OrderStatusEnum {

}

export interface PageDTO {
  page?: Item;
  paginas?: Item[];
  artigos?: Item[];
  categorias?: Item[];
  banners?: Item[];
  posts?: Item[];
  equipes?: Item[];
  servicos?: Item[];
  depoimentos?: Item[];
  cursos?: Item[];
  marcas?: Item[];
  produtos?: Item[];
  products?: Item[];
  clientes?: Item[];
  fotos?: Item[];
  portfolios?: Item[];
  sections?: Item[];
}

export interface PageRequest {
  id?: number;
  ativo?: boolean;
  excluido?: boolean;
  destaque?: boolean;
  ordem?: number;
  dataCriacao?: string;
  dataEdicao?: string;
  nome?: string;
  route?: string;
  deleteRoute?: string;
  detailRoute?: string;
  post?: string;
  tela?: string;
  backplace?: string;
  obs?: string;
  tableAction?: string;
  jsonContent?: string;
  menuId?: number;
  entityName?: string;
  entityRoute?: string;
}

export interface PageResponse {
  id?: number;
  ativo?: boolean;
  excluido?: boolean;
  destaque?: boolean;
  ordem?: number;
  dataCriacao?: string;
  dataEdicao?: string;
  nome?: string;
  route?: string;
  deleteRoute?: string;
  detailRoute?: string;
  post?: string;
  tela?: string;
  backplace?: string;
  obs?: string;
  tableAction?: string;
  jsonContent?: string;
  menuId?: number;
  entityName?: string;
  entityRoute?: string;
}

export interface PageResponsePaginatedResponse {
  success?: boolean;
  message?: string;
  item?: PageResponse[];
  pagination?: PaginatedJson;
  items?: PageResponse[];
}

export interface PaginaRequest {
  id?: number;
  ativo?: boolean;
  excluido?: boolean;
  destaque?: boolean;
  ordem?: number;
  dataCriacao?: string;
  dataEdicao?: string;
  titulo?: string;
  subtitulo?: string;
  descricao?: string;
  tags?: string;
  url?: string;
  slug?: string;
  jsonContent?: string;
  categoriaId?: number;
}

export interface PaginaResponse {
  id?: number;
  ativo?: boolean;
  excluido?: boolean;
  destaque?: boolean;
  ordem?: number;
  dataCriacao?: string;
  dataEdicao?: string;
  titulo?: string;
  subtitulo?: string;
  descricao?: string;
  tags?: string;
  url?: string;
  slug?: string;
  jsonContent?: string;
  categoriaId?: number;
}

export interface PaginaResponsePaginatedResponse {
  success?: boolean;
  message?: string;
  item?: PaginaResponse[];
  pagination?: PaginatedJson;
  items?: PaginaResponse[];
}

export interface PaginaResponseSharedApiResponse {
  success?: boolean;
  message?: string;
  item?: PaginaResponse;
}

export interface PaginatedJson {
  totalItems?: number;
  totalPages?: number;
  page?: number;
  pageSize?: number;
  hasNextPage?: boolean;
  hasPreviousPage?: boolean;
  startPage?: number;
  endPage?: number;
  pages?: number[];
}

export interface Pagination {
  pageTotal?: number;
  pageSize?: number;
  pageNumber?: number;
  hasNextPage?: boolean;
  hasPreviousPage?: boolean;
  isFirstPage?: boolean;
  isLastPage?: boolean;
  endPage?: number;
  startPage?: number;
  totalPages?: number;
  totalItems?: number;
  pages?: number[];
}

export interface ParameterAttributes {

}

export interface ParameterInfo {
  attributes?: ParameterAttributes;
  member?: MemberInfo;
  name?: string;
  parameterType?: Type;
  position?: number;
  isIn?: boolean;
  isLcid?: boolean;
  isOptional?: boolean;
  isOut?: boolean;
  isRetval?: boolean;
  defaultValue?: any;
  rawDefaultValue?: any;
  hasDefaultValue?: boolean;
  customAttributes?: CustomAttributeData[];
  metadataToken?: number;
}

export interface ParticipantDto {
  id?: number;
  ativo?: boolean;
  excluido?: boolean;
  destaque?: boolean;
  ordem?: number;
  dataCriacao?: string;
  dataEdicao?: string;
  name?: string;
  email?: string;
  cpf?: string;
  phone?: string;
  dataNascimento?: string;
  jsonContent?: string;
  orderItemId?: number;
  password?: string;
  login?: string;
  userId?: number;
}

export interface ParticipantRequest {
  id?: number;
  ativo?: boolean;
  excluido?: boolean;
  destaque?: boolean;
  ordem?: number;
  dataCriacao?: string;
  dataEdicao?: string;
  name?: string;
  email?: string;
  cpf?: string;
  phone?: string;
  dataNascimento?: string;
  jsonContent?: string;
  orderItemId?: number;
  password?: string;
  login?: string;
  userId?: number;
}

export interface ParticipantResponse {
  id?: number;
  ativo?: boolean;
  excluido?: boolean;
  destaque?: boolean;
  ordem?: number;
  dataCriacao?: string;
  dataEdicao?: string;
  name?: string;
  email?: string;
  cpf?: string;
  phone?: string;
  dataNascimento?: string;
  jsonContent?: string;
  orderItemId?: number;
  password?: string;
  login?: string;
  userId?: number;
}

export interface ParticipantResponsePaginatedResponse {
  success?: boolean;
  message?: string;
  item?: ParticipantResponse[];
  pagination?: SharedPaginatedJson;
  items?: ParticipantResponse[];
}

export interface ParticipantResponseSharedApiResponse {
  success?: boolean;
  message?: string;
  item?: ParticipantResponse;
}

export interface ParticipantResumeDto {
  name?: string;
  email?: string;
  cpf?: string;
  scheduleDate?: string;
  startTime?: string;
  endTime?: string;
}

export interface PayHubException {
  message?: string;
  code?: string;
  field?: string;
  innerException?: Exception;
}

export interface PaymentConfig {
  isActive?: boolean;
  isDeleted?: boolean;
  createdAt?: string;
  updatedAt?: string;
  id?: number;
  guid: string;
  unitPrice?: number;
  packageUnitPrice?: number;
  packageCount?: number;
  unitPriceInstallment?: number;
  packageUnitPriceInstallment?: number;
  description?: string;
}

export interface PaymentConfigInfoResponse {
  total?: number;
  totalFormatted?: string;
  totalWithoutDiscount?: number;
  totalWithoutDiscountFormatted?: string;
  subTotal?: number;
  subTotalFormatted?: string;
  installments?: InstallmentsResponse;
  showFee?: boolean;
  hasCoupon?: boolean;
  coupon?: CouponInfoResponse;
  subscriptionPlanDiscount?: SubscriptionPlanDiscount;
  paymentMethods?: PaymentMethodResponse[];
  installmentsDetails?: InstallmentDetailResponse[];
}

export interface PaymentConfigInfoResponseResultPatternDto {
  success?: boolean;
  errors?: PayHubException[];
  message?: string;
  item?: PaymentConfigInfoResponse;
}

export interface PaymentConfigRequest {
  unitPrice?: number;
  packageUnitPrice?: number;
  packageCount?: number;
  unitPriceInstallment?: number;
  packageUnitPriceInstallment?: number;
  description?: string;
}

export interface PaymentConfigResponse {
  id?: number;
  guid?: string;
  unitPrice?: number;
  packageUnitPrice?: number;
  packageCount?: number;
  unitPriceInstallment?: number;
  packageUnitPriceInstallment?: number;
  description?: string;
  isActive?: boolean;
  isDeleted?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface PaymentMethodResponse {
  method?: string;
}

export interface PaymentStatus {

}

export interface PdiCreateOrUpdateRequest {
  title?: string;
  description?: string;
  startDateUtc?: string;
  endDateUtc?: string;
  jsonQuestions?: string;
  sector?: string;
  status?: string;
  integrationType?: PdiIntegrationType;
}

export interface PdiIntegrationType {

}

export interface PdiResponse {
  id?: number;
  title?: string;
  description?: string;
  status?: string;
  percentageCompleted?: number;
  usersCompleted?: number;
  usersTotal?: number;
  startDateUtc?: string;
  endDateUtc?: string;
  jsonQuestions?: string;
  sector?: string;
  integrationTypeName?: string;
  isIntegration?: boolean;
}

export interface PdiResponseApiResponse {
  success?: boolean;
  message?: string;
  item?: PdiResponse;
}

export interface PdiResponsePaginatedResponse {
  success?: boolean;
  message?: string;
  item?: PdiResponse[];
  pagination?: SharedPaginatedJson;
  items?: PdiResponse[];
}

export interface PdiSubmitResponseRequest {
  pdiId?: number;
  jsonAnswers?: string;
  integrationType?: PdiIntegrationType;
}

export interface PdiUserDetailResponseDto {
  id?: number;
  userName?: string;
  jsonAnswers?: string;
  submittedAt?: string;
}

export interface PdiUserDetailResponseDtoIEnumerableApiResponse {
  success?: boolean;
  message?: string;
  item?: PdiUserDetailResponseDto[];
}

export interface PdiUserResponseDto {
  id?: number;
  userName?: string;
  position?: string;
  manager?: string;
  role?: string;
  jsonAnswers?: string;
  submittedAt?: string;
}

export interface PdiUserResponseDtoApiResponse {
  success?: boolean;
  message?: string;
  item?: PdiUserResponseDto;
}

export interface Permission {
  id?: number;
  name: string;
  description?: string;
  isActive?: boolean;
  isDeleted?: boolean;
  createdAt?: string;
  updatedAt?: string;
  rolePermissions?: RolePermission[];
}

export interface PixTransactionResponse {
  encodedImage?: string;
  payload?: string;
  expirationDate?: string;
}

export interface PlanDto {
  id?: number;
  name?: string;
  features?: FeatureDto[];
}

export interface PlanRestrictionEnum {

}

export interface PortfolioRequest {
  id?: number;
  ativo?: boolean;
  excluido?: boolean;
  destaque?: boolean;
  ordem?: number;
  dataCriacao?: string;
  dataEdicao?: string;
  titulo?: string;
  subtitulo?: string;
  descricao?: string;
  tags?: string;
  url?: string;
  slug?: string;
  jsonContent?: string;
  categoriaId?: number;
}

export interface PortfolioResponse {
  id?: number;
  ativo?: boolean;
  excluido?: boolean;
  destaque?: boolean;
  ordem?: number;
  dataCriacao?: string;
  dataEdicao?: string;
  titulo?: string;
  subtitulo?: string;
  descricao?: string;
  tags?: string;
  url?: string;
  slug?: string;
  jsonContent?: string;
  categoriaId?: number;
}

export interface PortfolioResponsePaginatedResponse {
  success?: boolean;
  message?: string;
  item?: PortfolioResponse[];
  pagination?: PaginatedJson;
  items?: PortfolioResponse[];
}

export interface PortfolioResponseSharedApiResponse {
  success?: boolean;
  message?: string;
  item?: PortfolioResponse;
}

export interface ProblemDetails {
  type?: string;
  title?: string;
  status?: number;
  detail?: string;
  instance?: string;
}

export interface ProductMessageTarget {
  productGuid?: string;
  message?: string;
}

export interface Produto {
  id?: number;
  ativo?: boolean;
  excluido?: boolean;
  destaque?: boolean;
  ordem?: number;
  dataCriacao?: string;
  dataEdicao?: string;
  preco?: number;
  precoPromo?: number;
  precoPromoParcelado?: number;
  precoParcelado?: number;
  destaqueVitrine?: boolean;
  amount?: number;
  maxCustomer?: number;
  duration?: number;
  sku?: string;
  guid?: string;
  directoryId?: number;
  directory?: DirectoryEntity;
  courseId?: number;
  bookingLimitType?: BookingLimitTypeEnum;
  paymentConfigId?: number;
  paymentConfig?: PaymentConfig;
  validityInfo?: string;
  productionInfo?: string;
  manufacturingInfo?: string;
}

export interface ProdutoRequest {
  id?: number;
  ativo?: boolean;
  excluido?: boolean;
  destaque?: boolean;
  ordem?: number;
  dataCriacao?: string;
  dataEdicao?: string;
  titulo?: string;
  subtitulo?: string;
  descricao?: string;
  tags?: string;
  url?: string;
  slug?: string;
  jsonContent?: string;
  categoriaId?: number;
  preco?: number;
  precoParcelado?: number;
  precoPromo?: number;
  precoPromoParcelado?: number;
  regraPrecoPromo?: number;
  destaqueVitrine?: boolean;
  amount?: number;
  maxCustomer?: number;
  duration?: number;
  sku?: string;
  directoryId?: number;
  guid?: string;
  courseId?: number;
  bookingLimitType?: BookingLimitTypeEnum;
  validityInfo?: string;
  productionInfo?: string;
  manufacturingInfo?: string;
}

export interface ProdutoResponse {
  id?: number;
  ativo?: boolean;
  excluido?: boolean;
  destaque?: boolean;
  ordem?: number;
  dataCriacao?: string;
  dataEdicao?: string;
  titulo?: string;
  subtitulo?: string;
  descricao?: string;
  tags?: string;
  url?: string;
  slug?: string;
  jsonContent?: string;
  categoriaId?: number;
  preco?: number;
  precoParcelado?: number;
  precoPromo?: number;
  precoPromoParcelado?: number;
  regraPrecoPromo?: number;
  destaqueVitrine?: boolean;
  amount?: number;
  maxCustomer?: number;
  duration?: number;
  sku?: string;
  directoryId?: number;
  guid?: string;
  courseId?: number;
  bookingLimitType?: BookingLimitTypeEnum;
  validityInfo?: string;
  productionInfo?: string;
  manufacturingInfo?: string;
  bookingLimitDisplay?: string;
}

export interface ProdutoResponsePaginatedResponse {
  success?: boolean;
  message?: string;
  item?: ProdutoResponse[];
  pagination?: PaginatedJson;
  items?: ProdutoResponse[];
}

export interface ProdutoResponseSharedApiResponse {
  success?: boolean;
  message?: string;
  item?: ProdutoResponse;
}

export interface PropertyAttributes {

}

export interface PropertyInfo {
  name?: string;
  declaringType?: Type;
  reflectedType?: Type;
  module?: Module;
  customAttributes?: CustomAttributeData[];
  isCollectible?: boolean;
  metadataToken?: number;
  memberType?: MemberTypes;
  propertyType?: Type;
  attributes?: PropertyAttributes;
  isSpecialName?: boolean;
  canRead?: boolean;
  canWrite?: boolean;
  getMethod?: MethodInfo;
  setMethod?: MethodInfo;
}

export interface ProviderType {

}

export interface PublicationStatusEnum {

}

export interface QuickSurveyCreateOrUpdateRequest {
  title?: string;
  description?: string;
  indicator?: string;
  jsonQuestions?: string;
  sector?: string;
  status?: string;
}

export interface QuickSurveyResponse {
  id?: number;
  title?: string;
  description?: string;
  indicator?: string;
  createdAt?: string;
  jsonQuestions?: string;
  sector?: string;
  status?: string;
}

export interface QuickSurveyResponseApiResponse {
  success?: boolean;
  message?: string;
  item?: QuickSurveyResponse;
}

export interface QuickSurveyResponsePaginatedResponse {
  success?: boolean;
  message?: string;
  item?: QuickSurveyResponse[];
  pagination?: PaginatedJson;
  items?: QuickSurveyResponse[];
}

export interface QuickSurveyUserResponseRequest {
  jsonAnswers?: string;
}

export interface RateInteraction {
  rating?: number;
  respondents?: number;
  items?: RateInteractionItem[];
}

export interface RateInteractionItem {
  id?: string;
  title?: string;
  rating?: string;
  respondents?: number;
}

export interface RelatedParams {
  entityKey?: string;
  search?: string;
  createdFrom?: string;
  createdTo?: string;
  orderBy?: string;
  include?: string;
  page?: number;
  pageSize?: number;
  filters?: Record<string, string>;
  sourceFilters?: SharedSourceFilter[];
  target?: TargetResponse;
  onlyActives?: boolean;
  getIsHistory?: boolean;
  source?: SourceResponse;
}

export interface RelationNodeResponse {
  table: string;
  id: number;
  display?: string;
  entityKey?: string;
  jsonContent?: string;
  active?: boolean;
  linkedToRoot?: boolean;
  children?: RelationNodeResponse[];
}

export interface RelationNodeResponseApiResponse {
  success?: boolean;
  message?: string;
  item?: RelationNodeResponse;
}

export interface ReplaceStopsDto {
  stops?: TripStopDto[];
}

export interface ReplaceStopsResponse {
  stops?: TripStopResponse[];
}

export interface Role {
  id?: number;
  name: string;
  description?: string;
  isActive?: boolean;
  isDeleted?: boolean;
  createdAt?: string;
  updatedAt?: string;
  userRoles?: UserRole[];
  rolePermissions?: RolePermission[];
}

export interface RolePermission {
  roleId?: number;
  permissionId?: number;
  role?: Role;
  permission?: Permission;
}

export interface RolesRequest {
  id?: number;
  name?: string;
  description?: string;
  isActive?: boolean;
  isDeleted?: boolean;
}

export interface RolesResponse {
  id?: number;
  name?: string;
  description?: string;
  isActive?: boolean;
  isDeleted?: boolean;
}

export interface RolesResponsePaginatedResponse {
  success?: boolean;
  message?: string;
  item?: RolesResponse[];
  pagination?: PaginatedJson;
  items?: RolesResponse[];
}

export interface RolesResponseSharedApiResponse {
  success?: boolean;
  message?: string;
  item?: RolesResponse;
}

export interface RulesConfigResponse {
  minimumPurchaseValue?: number;
  minimumPurchaseValueFormatted?: string;
  maximumPurchaseValue?: number;
  maximumPurchaseValueFormatted?: string;
}

export interface RuntimeFieldHandle {
  value?: IntPtr;
}

export interface RuntimeMethodHandle {
  value?: IntPtr;
}

export interface RuntimeTypeHandle {
  value?: IntPtr;
}

export interface SaleAddressDto {
  street?: string;
  number?: string;
  complement?: string;
  city?: string;
  state?: string;
  postalCode?: string;
  county?: string;
}

export interface SaleDetailResponse {
  id?: number;
  orderNumber?: string;
  status?: OrderStatusEnum;
  statusName?: string;
  createdAt?: string;
  products?: SaleProductDto[];
  subtotal?: SaleSubtotalDto;
  paymentInfo?: SalePaymentInfoDto;
  address?: SaleAddressDto;
  usuario?: UsuarioDto;
}

export interface SalePaymentInfoDto {
  paymentType?: string;
  creditCardBrand?: string;
  creditCardLastDigits?: string;
}

export interface SaleProductDto {
  id?: number;
  name?: string;
  price?: number;
  qty?: number;
  image?: string;
}

export interface SaleResponse {
  id?: number;
  status?: number;
  statusName?: string;
  price?: number;
  createdAt?: string;
  dueDate?: string;
  items?: OrderItemDto[];
  usuario?: UsuarioDto;
  paymentType?: string;
  orderNumber?: string;
}

export interface SaleResponsePaginatedResponse {
  success?: boolean;
  message?: string;
  item?: SaleResponse[];
  pagination?: SharedPaginatedJson;
  items?: SaleResponse[];
}

export interface SaleSubtotalDto {
  itemsTotal?: number;
  shipping?: number;
  total?: number;
}

export interface Schedule {
  id?: number;
  ativo?: boolean;
  excluido?: boolean;
  destaque?: boolean;
  ordem?: number;
  dataCriacao?: string;
  dataEdicao?: string;
  scheduleDate?: string;
  scheduleEndDate?: string;
  startTime?: string;
  endTime?: string;
  quantity?: number;
  directoryId?: number;
  directory?: DirectoryEntity;
  title?: string;
}

export interface ScheduleRequest {
  id?: number;
  ativo?: boolean;
  excluido?: boolean;
  destaque?: boolean;
  ordem?: number;
  dataCriacao?: string;
  dataEdicao?: string;
  scheduleDate?: string;
  scheduleEndDate?: string;
  startTime?: string;
  endTime?: string;
  quantity?: number;
  directoryId?: number;
  title?: string;
}

export interface ScheduleRequestDto {
  scheduleDate?: string;
  startTime?: string;
  endTime?: string;
}

export interface ScheduleResponse {
  id?: number;
  ativo?: boolean;
  excluido?: boolean;
  destaque?: boolean;
  ordem?: number;
  dataCriacao?: string;
  dataEdicao?: string;
  scheduleDate?: string;
  scheduleEndDate?: string;
  startTime?: string;
  endTime?: string;
  quantity?: number;
  directoryId?: number;
  title?: string;
}

export interface ScheduleResponsePaginatedResponse {
  success?: boolean;
  message?: string;
  item?: ScheduleResponse[];
  pagination?: PaginatedJson;
  items?: ScheduleResponse[];
}

export interface ScheduleResponseSharedApiResponse {
  success?: boolean;
  message?: string;
  item?: ScheduleResponse;
}

export interface SectionRequest {
  id?: number;
  ref?: string;
  linkUrl?: string;
  videoUrl?: string;
  jsonContent?: string;
  enabled?: boolean;
  i18n?: Record<string, TranslationDto>;
  title?: string;
  subtitle?: string;
  description?: string;
  linkText?: string;
}

export interface SecurityRuleSet {

}

export interface SelectionProcessRequest {
  ativo?: boolean;
  excluido?: boolean;
  destaque?: boolean;
  ordem?: number;
  dataCriacao?: string;
  dataEdicao?: string;
  titulo?: string;
  subtitulo?: string;
  descricao?: string;
  tags?: string;
  url?: string;
  slug?: string;
  jsonContent?: string;
  id?: number;
  candidatoId?: number;
  jobOpportunityId?: number;
  statusId?: number;
  mensagem?: string;
  curriculum?: string;
}

export interface SelectionProcessResponse {
  id?: number;
  ativo?: boolean;
  excluido?: boolean;
  destaque?: boolean;
  ordem?: number;
  dataCriacao?: string;
  dataEdicao?: string;
  titulo?: string;
  subtitulo?: string;
  descricao?: string;
  tags?: string;
  url?: string;
  slug?: string;
  jsonContent?: string;
  nome?: string;
  setorId?: number;
  setor?: string;
  cargoId?: number;
  cargo?: string;
  lojaId?: number;
  loja?: string;
  localidade?: string;
  uf?: string;
  phone?: string;
  email?: string;
  cpf?: string;
  statusId?: number;
  status?: string;
  statusColor?: string;
  curriculum?: string;
  mensagem?: string;
  jobId?: number;
  jobName?: string;
}

export interface SelectionProcessResponsePaginatedResponse {
  success?: boolean;
  message?: string;
  item?: SelectionProcessResponse[];
  pagination?: PaginatedJson;
  items?: SelectionProcessResponse[];
}

export interface SelectionProcessResponseSharedApiResponse {
  success?: boolean;
  message?: string;
  item?: SelectionProcessResponse;
}

export interface Servico {
  id?: number;
  ativo?: boolean;
  excluido?: boolean;
  destaque?: boolean;
  ordem?: number;
  dataCriacao?: string;
  dataEdicao?: string;
  titulo?: string;
  subtitulo?: string;
  descricao?: string;
  tags?: string;
  url?: string;
  slug?: string;
  jsonContent?: string;
  paginaId?: number;
  chave?: string;
  categoriaId?: number;
  categoria?: Categoria;
  equipeId?: number;
  equipe?: Equipe;
  extra1?: string;
  extra2?: string;
  extra3?: string;
  extra4?: string;
  extra5?: string;
  extra6?: string;
  extra7?: string;
  extra8?: string;
  extra9?: string;
  extra10?: string;
  extra11?: string;
  extra12?: string;
  extra13?: string;
  extra14?: string;
  extra15?: string;
  extra16?: string;
  extra17?: string;
  extra18?: string;
  menu?: boolean;
  extra19?: string;
  extra20?: string;
  extra21?: string;
  extra22?: string;
  extra23?: string;
  extra24?: string;
}

export interface ServicoRequest {
  id?: number;
  ativo?: boolean;
  excluido?: boolean;
  destaque?: boolean;
  ordem?: number;
  dataCriacao?: string;
  dataEdicao?: string;
  titulo?: string;
  subtitulo?: string;
  descricao?: string;
  tags?: string;
  url?: string;
  slug?: string;
  jsonContent?: string;
  categoriaId?: number;
}

export interface ServicoResponse {
  id?: number;
  ativo?: boolean;
  excluido?: boolean;
  destaque?: boolean;
  ordem?: number;
  dataCriacao?: string;
  dataEdicao?: string;
  titulo?: string;
  subtitulo?: string;
  descricao?: string;
  tags?: string;
  url?: string;
  slug?: string;
  jsonContent?: string;
  categoriaId?: number;
}

export interface ServicoResponsePaginatedResponse {
  success?: boolean;
  message?: string;
  item?: ServicoResponse[];
  pagination?: SharedPaginatedJson;
  items?: ServicoResponse[];
}

export interface ServicoResponseSharedApiResponse {
  success?: boolean;
  message?: string;
  item?: ServicoResponse;
}

export interface Setor {
  id?: number;
  ativo?: boolean;
  excluido?: boolean;
  destaque?: boolean;
  ordem?: number;
  dataCriacao?: string;
  dataEdicao?: string;
  titulo?: string;
  subtitulo?: string;
  descricao?: string;
  tags?: string;
  url?: string;
  slug?: string;
  jsonContent?: string;
  jobsOpportunity?: JobOpportunity[];
  cargo?: Cargo[];
  usuarioXSetor?: UsuarioXSetor[];
  lojaId?: number;
  loja?: Loja;
}

export interface SetorRequest {
  id?: number;
  ativo?: boolean;
  excluido?: boolean;
  destaque?: boolean;
  ordem?: number;
  dataCriacao?: string;
  dataEdicao?: string;
  titulo?: string;
  subtitulo?: string;
  descricao?: string;
  tags?: string;
  url?: string;
  slug?: string;
  jsonContent?: string;
}

export interface SetorResponse {
  id?: number;
  ativo?: boolean;
  excluido?: boolean;
  destaque?: boolean;
  ordem?: number;
  dataCriacao?: string;
  dataEdicao?: string;
  titulo?: string;
  subtitulo?: string;
  descricao?: string;
  tags?: string;
  url?: string;
  slug?: string;
  jsonContent?: string;
}

export interface SetorResponsePaginatedResponse {
  success?: boolean;
  message?: string;
  item?: SetorResponse[];
  pagination?: SharedPaginatedJson;
  items?: SetorResponse[];
}

export interface SetorResponseSharedApiResponse {
  success?: boolean;
  message?: string;
  item?: SetorResponse;
}

export interface SetoresResponse {
  titulo?: string;
  id?: number;
}

export interface SharedPaginatedJson {
  totalItems?: number;
  totalPages?: number;
  page?: number;
  pageSize?: number;
  hasNextPage?: boolean;
  hasPreviousPage?: boolean;
  startPage?: number;
  endPage?: number;
  pages?: number[];
}

export interface SharedSourceFilter {
  source?: string;
  sourceIds?: number[];
  sourceUrls?: string[];
  keyValues?: string[];
}

export interface ShippingQuoteOptionResponse {
  shippingType?: ShippingType;
  shippingTypeName?: string;
  value?: number;
  estimatedTime?: number;
}

export interface ShippingQuoteRequest {
  cepOrigem?: string;
  cepDestino?: string;
  peso?: number;
  valorDeclarado?: number;
  valorPorKm?: number;
}

export interface ShippingQuoteResponse {
  options?: ShippingQuoteOptionResponse[];
}

export interface ShippingType {

}

export interface SourceFilter {
  source?: string;
  sourceIds?: number[];
  sourceUrls?: string[];
  keyValues?: string[];
}

export interface SourceResponse {
  entityKey?: string;
  dependsOn?: DependsOnResponse;
}

export interface SplitDto {
  walletId?: string;
  fixedValue?: number;
  percentualValue?: number;
  externalReference?: string;
  description?: string;
  isPorcentage?: boolean;
}

export interface Status {
  id?: number;
  ativo?: boolean;
  excluido?: boolean;
  destaque?: boolean;
  ordem?: number;
  dataCriacao?: string;
  dataEdicao?: string;
  titulo?: string;
  subtitulo?: string;
  descricao?: string;
  tags?: string;
  url?: string;
  slug?: string;
  jsonContent?: string;
  entityKey?: string;
  color?: string;
}

export interface StatusEnum {

}

export interface StatusRequest {
  id?: number;
  ativo?: boolean;
  excluido?: boolean;
  destaque?: boolean;
  ordem?: number;
  dataCriacao?: string;
  dataEdicao?: string;
  titulo?: string;
  subtitulo?: string;
  descricao?: string;
  tags?: string;
  url?: string;
  slug?: string;
  jsonContent?: string;
  entityKey?: string;
  color?: string;
}

export interface StatusResponse {
  id?: number;
  ativo?: boolean;
  excluido?: boolean;
  destaque?: boolean;
  ordem?: number;
  dataCriacao?: string;
  dataEdicao?: string;
  titulo?: string;
  subtitulo?: string;
  descricao?: string;
  tags?: string;
  url?: string;
  slug?: string;
  jsonContent?: string;
  entityKey?: string;
  color?: string;
}

export interface StatusResponsePaginatedResponse {
  success?: boolean;
  message?: string;
  item?: StatusResponse[];
  pagination?: SharedPaginatedJson;
  items?: StatusResponse[];
}

export interface StatusResponseSharedApiResponse {
  success?: boolean;
  message?: string;
  item?: StatusResponse;
}

export interface StoreRequest {
  storeKey?: string;
  name?: string;
  login?: string;
  password?: string;
  urlVercel?: string;
}

export interface StringApiResponse {
  success?: boolean;
  message?: string;
  item?: string;
}

export interface StringPaginatedResponse {
  success?: boolean;
  message?: string;
  item?: string[];
  pagination?: SharedPaginatedJson;
  items?: string[];
}

export interface StringSharedApiResponse {
  success?: boolean;
  message?: string;
  item?: string;
}

export interface StructLayoutAttribute {
  typeId?: any;
  value?: LayoutKind;
}

export interface SubAccountDto {
  id?: number;
  asaasAccountId?: string;
  walletId?: string;
  bank?: string;
  accountNumber?: string;
  accountDigit?: string;
  token?: string;
  accountType?: AccountType;
  hasPaidSignupFee?: boolean;
}

export interface SubCategoria {
  id?: number;
  ativo?: boolean;
  excluido?: boolean;
  destaque?: boolean;
  ordem?: number;
  dataCriacao?: string;
  dataEdicao?: string;
  titulo?: string;
  subtitulo?: string;
  descricao?: string;
  tags?: string;
  url?: string;
  slug?: string;
  jsonContent?: string;
  categoriaId?: number;
  tipoCategoriaId?: number;
  categoria?: Categoria;
  tipoCategoria?: TipoCategoria;
}

export interface SubscriptionCheckoutRequest {
  checkout?: CheckoutDto;
  subscriptionPlanOrder?: SubscriptionPlanOrderRequest;
  couponCode?: string;
}

export interface SubscriptionPlan {
  id?: number;
  isActive?: boolean;
  isDeleted?: boolean;
  createdAt?: string;
  updatedAt?: string;
  name?: string;
  description?: string;
  subtitle?: string;
  priceMonthly?: number;
  priceYearly?: number;
  trialDays?: number;
  isFree?: boolean;
  isDefault?: boolean;
  isHighlighted?: boolean;
  maxUsers?: number;
  maxStorageMb?: number;
  durationInDays?: number;
  periodType?: string;
  isAboutCourse?: boolean;
  discountValue?: number;
  discountType?: TypeDiscount;
}

export interface SubscriptionPlanDiscount {
  planName?: string;
  discount?: number;
  discountFormatted?: string;
  discountType?: TypeDiscount;
  discountTypeName?: string;
}

export interface SubscriptionPlanDto {
  id?: number;
  isActive?: boolean;
  isDeleted?: boolean;
  createdAt?: string;
  updatedAt?: string;
  name?: string;
  description?: string;
  subtitle?: string;
  priceMonthly?: number;
  priceYearly?: number;
  trialDays?: number;
  isFree?: boolean;
  isAnnual?: boolean;
  isDefault?: boolean;
  isHighlighted?: boolean;
  maxUsers?: number;
  maxStorageMb?: number;
  discountValue?: number;
  discountType?: TypeDiscount;
  discountTypeName?: string;
}

export interface SubscriptionPlanFeatureRequest {
  id?: number;
  isActive?: boolean;
  isDeleted?: boolean;
  createdAt?: string;
  updatedAt?: string;
  entityKey?: string;
  featureId?: number;
  subscriptionPlanId?: number;
}

export interface SubscriptionPlanFeatureResponse {
  id?: number;
  isActive?: boolean;
  isDeleted?: boolean;
  createdAt?: string;
  updatedAt?: string;
  entityKey?: string;
  featureId?: number;
  subscriptionPlanId?: number;
}

export interface SubscriptionPlanFeatureResponsePaginatedResponse {
  success?: boolean;
  message?: string;
  item?: SubscriptionPlanFeatureResponse[];
  pagination?: SharedPaginatedJson;
  items?: SubscriptionPlanFeatureResponse[];
}

export interface SubscriptionPlanFeatureResponseSharedApiResponse {
  success?: boolean;
  message?: string;
  item?: SubscriptionPlanFeatureResponse;
}

export interface SubscriptionPlanOrderHistoryResponse {
  subscriptionId?: number;
  subscriptionPlanId?: number;
  subscriptionProviderId?: string;
  subscriptionStatusName?: string;
  subscriptionStatus?: SubscriptionStatusEnum;
  subscriptionCreatedAt?: string;
  subscriptionDueDate?: string;
  subscriptionExpirationDate?: string;
  subscriptionPaidDate?: string;
  lastEmailSended?: string;
  creditCardNumber?: string;
  creditCardBrand?: string;
  price?: number;
  daysRemaining?: number;
  couponDiscount?: number;
}

export interface SubscriptionPlanOrderHistoryResponsePaginatedResponse {
  success?: boolean;
  message?: string;
  item?: SubscriptionPlanOrderHistoryResponse[];
  pagination?: SharedPaginatedJson;
  items?: SubscriptionPlanOrderHistoryResponse[];
}

export interface SubscriptionPlanOrderRequest {
  id?: number;
  usuarioId?: number;
  subscriptionPlanId?: number;
  subscriptionPlanProviderId?: string;
  orderNumber?: string;
  subscriptionStatus?: SubscriptionStatusEnum;
  orderStatus?: OrderStatusEnum;
  createdAt?: string;
  updatedAt?: string;
  isActive?: boolean;
  creditCardBrand?: string;
  creditCardNumber?: string;
  subscriptionNextDueDate?: string;
  subscriptionPaidDate?: string;
  subscriptionExpirationDate?: string;
  daysRemaining?: number;
  couponId?: number;
  couponDiscount?: number;
}

export interface SubscriptionPlanOrderResponse {
  id?: number;
  usuarioId?: number;
  subscriptionPlanId?: number;
  subscriptionPlanProviderId?: string;
  orderNumber?: string;
  subscriptionStatus?: SubscriptionStatusEnum;
  orderStatus?: OrderStatusEnum;
  createdAt?: string;
  updatedAt?: string;
  isActive?: boolean;
  creditCardBrand?: string;
  creditCardNumber?: string;
  subscriptionNextDueDate?: string;
  subscriptionPaidDate?: string;
  subscriptionExpirationDate?: string;
  daysRemaining?: number;
  couponId?: number;
  couponDiscount?: number;
  subscriptionPlan?: SubscriptionPlanDto;
  usuario?: UsuarioDto;
  subscriptionStatusName?: string;
  orderStatusName?: string;
  total?: number;
}

export interface SubscriptionPlanOrderResponsePaginatedResponse {
  success?: boolean;
  message?: string;
  item?: SubscriptionPlanOrderResponse[];
  pagination?: SharedPaginatedJson;
  items?: SubscriptionPlanOrderResponse[];
}

export interface SubscriptionPlanRequest {
  id?: number;
  isActive?: boolean;
  isDeleted?: boolean;
  createdAt?: string;
  updatedAt?: string;
  name?: string;
  description?: string;
  subtitle?: string;
  priceMonthly?: number;
  priceYearly?: number;
  trialDays?: number;
  isFree?: boolean;
  isAnnual?: boolean;
  isDefault?: boolean;
  isHighlighted?: boolean;
  maxUsers?: number;
  maxStorageMb?: number;
  discountValue?: number;
  discountType?: TypeDiscount;
  discountTypeName?: string;
  courseGuids?: string[];
  isAboutCourse?: boolean;
}

export interface SubscriptionPlanResponse {
  id?: number;
  isActive?: boolean;
  isDeleted?: boolean;
  createdAt?: string;
  updatedAt?: string;
  name?: string;
  description?: string;
  subtitle?: string;
  priceMonthly?: number;
  priceYearly?: number;
  trialDays?: number;
  isFree?: boolean;
  isAnnual?: boolean;
  isDefault?: boolean;
  isHighlighted?: boolean;
  maxUsers?: number;
  maxStorageMb?: number;
  discountValue?: number;
  discountType?: TypeDiscount;
  features?: FeatureDto[];
  courseResponses?: CourseShortResponse[];
  isAboutCourse?: boolean;
  isActualPlan?: boolean;
  courses?: CourseShortResponse[];
  discountTypeName?: string;
}

export interface SubscriptionPlanResponsePaginatedResponse {
  success?: boolean;
  message?: string;
  item?: SubscriptionPlanResponse[];
  pagination?: SharedPaginatedJson;
  items?: SubscriptionPlanResponse[];
}

export interface SubscriptionPlanResponseSharedApiResponse {
  success?: boolean;
  message?: string;
  item?: SubscriptionPlanResponse;
}

export interface SubscriptionResponse {
  discount?: DiscountDto;
  interest?: InterestDto;
  fine?: FineDto;
  split?: SplitDto[];
  creditCard?: CreditCardInfoResponse;
  invoiceUrl?: string;
  bankSlipUrl?: string;
  pixTransaction?: PixTransactionResponse;
  transactionReceiptUrl?: string;
  confirmedDate?: string;
  paymentDate?: string;
  id?: string;
  customer?: string;
  value?: number;
  billingType?: string;
  cycle?: string;
  nextDueDate?: string;
  description?: string;
  deleted?: boolean;
  status?: string;
}

export interface SubscriptionResponsePaginatedResponse {
  success?: boolean;
  message?: string;
  item?: SubscriptionResponse[];
  pagination?: SharedPaginatedJson;
  items?: SubscriptionResponse[];
}

export interface SubscriptionStatus {

}

export interface SubscriptionStatusEnum {

}

export interface TargetResponse {
  id?: number;
  tableName?: string;
  entityKey?: string;
}

export interface TipoCategoria {
  id?: number;
  ativo?: boolean;
  excluido?: boolean;
  destaque?: boolean;
  ordem?: number;
  dataCriacao?: string;
  dataEdicao?: string;
  titulo?: string;
  subtitulo?: string;
  descricao?: string;
  tags?: string;
  url?: string;
  slug?: string;
  jsonContent?: string;
  categorias?: Categoria[];
  subCategorias?: SubCategoria[];
}

export interface TipoCategoriaRequest {
  id?: number;
  ativo?: boolean;
  excluido?: boolean;
  destaque?: boolean;
  ordem?: number;
  dataCriacao?: string;
  dataEdicao?: string;
  titulo?: string;
  subtitulo?: string;
  descricao?: string;
  tags?: string;
  url?: string;
  slug?: string;
  jsonContent?: string;
}

export interface TipoCategoriaResponse {
  id?: number;
  ativo?: boolean;
  excluido?: boolean;
  destaque?: boolean;
  ordem?: number;
  dataCriacao?: string;
  dataEdicao?: string;
  titulo?: string;
  subtitulo?: string;
  descricao?: string;
  tags?: string;
  url?: string;
  slug?: string;
  jsonContent?: string;
}

export interface TipoCategoriaResponsePaginatedResponse {
  success?: boolean;
  message?: string;
  item?: TipoCategoriaResponse[];
  pagination?: PaginatedJson;
  items?: TipoCategoriaResponse[];
}

export interface TipoCategoriaResponseSharedApiResponse {
  success?: boolean;
  message?: string;
  item?: TipoCategoriaResponse;
}

export interface TranslationDto {
  title?: string;
  subtitle?: string;
  description?: string;
  linkText?: string;
}

export interface TripDetailResponse {
  id?: number;
  title?: string;
  thumbnail?: string;
  description?: string;
  map?: string;
  guid?: string;
  isOwner?: boolean;
  isBookmarked?: boolean;
  chatId?: number;
}

export interface TripResponse {
  id?: number;
  title?: string;
  thumbnail?: string;
  isBookmarked?: boolean;
  guid?: string;
  description?: string;
  map?: string;
  isHighlighted?: boolean;
}

export interface TripResponsePaginatedResponse {
  success?: boolean;
  message?: string;
  item?: TripResponse[];
  pagination?: SharedPaginatedJson;
  items?: TripResponse[];
}

export interface TripStopDto {
  label?: string;
  latitude?: number;
  longitude?: number;
  order?: number;
}

export interface TripStopResponse {
  id?: number;
  label?: string;
  latitude?: number;
  longitude?: number;
  order?: number;
}

export interface TripUpdateResponse {
  map?: string;
  title?: string;
  description?: string;
  isHighlighted?: boolean;
}

export interface TripUpdateResponseSharedApiResponse {
  success?: boolean;
  message?: string;
  item?: TripUpdateResponse;
}

export interface TrophyCourseResponse {
  name?: string;
  trophyImage?: string;
}

export interface Type {
  name?: string;
  customAttributes?: CustomAttributeData[];
  isCollectible?: boolean;
  metadataToken?: number;
  isInterface?: boolean;
  memberType?: MemberTypes;
  namespace?: string;
  assemblyQualifiedName?: string;
  fullName?: string;
  assembly?: Assembly;
  module?: Module;
  isNested?: boolean;
  declaringType?: Type;
  declaringMethod?: MethodBase;
  reflectedType?: Type;
  underlyingSystemType?: Type;
  isTypeDefinition?: boolean;
  isArray?: boolean;
  isByRef?: boolean;
  isPointer?: boolean;
  isConstructedGenericType?: boolean;
  isGenericParameter?: boolean;
  isGenericTypeParameter?: boolean;
  isGenericMethodParameter?: boolean;
  isGenericType?: boolean;
  isGenericTypeDefinition?: boolean;
  isSZArray?: boolean;
  isVariableBoundArray?: boolean;
  isByRefLike?: boolean;
  isFunctionPointer?: boolean;
  isUnmanagedFunctionPointer?: boolean;
  hasElementType?: boolean;
  genericTypeArguments?: Type[];
  genericParameterPosition?: number;
  genericParameterAttributes?: GenericParameterAttributes;
  attributes?: TypeAttributes;
  isAbstract?: boolean;
  isImport?: boolean;
  isSealed?: boolean;
  isSpecialName?: boolean;
  isClass?: boolean;
  isNestedAssembly?: boolean;
  isNestedFamANDAssem?: boolean;
  isNestedFamily?: boolean;
  isNestedFamORAssem?: boolean;
  isNestedPrivate?: boolean;
  isNestedPublic?: boolean;
  isNotPublic?: boolean;
  isPublic?: boolean;
  isAutoLayout?: boolean;
  isExplicitLayout?: boolean;
  isLayoutSequential?: boolean;
  isAnsiClass?: boolean;
  isAutoClass?: boolean;
  isUnicodeClass?: boolean;
  isCOMObject?: boolean;
  isContextful?: boolean;
  isEnum?: boolean;
  isMarshalByRef?: boolean;
  isPrimitive?: boolean;
  isValueType?: boolean;
  isSignatureType?: boolean;
  isSecurityCritical?: boolean;
  isSecuritySafeCritical?: boolean;
  isSecurityTransparent?: boolean;
  structLayoutAttribute?: StructLayoutAttribute;
  typeInitializer?: ConstructorInfo;
  typeHandle?: RuntimeTypeHandle;
  guid?: string;
  baseType?: Type;
  isSerializable?: boolean;
  containsGenericParameters?: boolean;
  isVisible?: boolean;
}

export interface TypeAttributes {

}

export interface TypeCategory {
  id?: number;
  name: string;
  description?: string;
  directoryCategories?: DirectoryCategory[];
}

export interface TypeDiscount {

}

export interface TypeInfo {
  name?: string;
  customAttributes?: CustomAttributeData[];
  isCollectible?: boolean;
  metadataToken?: number;
  isInterface?: boolean;
  memberType?: MemberTypes;
  namespace?: string;
  assemblyQualifiedName?: string;
  fullName?: string;
  assembly?: Assembly;
  module?: Module;
  isNested?: boolean;
  declaringType?: Type;
  declaringMethod?: MethodBase;
  reflectedType?: Type;
  underlyingSystemType?: Type;
  isTypeDefinition?: boolean;
  isArray?: boolean;
  isByRef?: boolean;
  isPointer?: boolean;
  isConstructedGenericType?: boolean;
  isGenericParameter?: boolean;
  isGenericTypeParameter?: boolean;
  isGenericMethodParameter?: boolean;
  isGenericType?: boolean;
  isGenericTypeDefinition?: boolean;
  isSZArray?: boolean;
  isVariableBoundArray?: boolean;
  isByRefLike?: boolean;
  isFunctionPointer?: boolean;
  isUnmanagedFunctionPointer?: boolean;
  hasElementType?: boolean;
  genericTypeArguments?: Type[];
  genericParameterPosition?: number;
  genericParameterAttributes?: GenericParameterAttributes;
  attributes?: TypeAttributes;
  isAbstract?: boolean;
  isImport?: boolean;
  isSealed?: boolean;
  isSpecialName?: boolean;
  isClass?: boolean;
  isNestedAssembly?: boolean;
  isNestedFamANDAssem?: boolean;
  isNestedFamily?: boolean;
  isNestedFamORAssem?: boolean;
  isNestedPrivate?: boolean;
  isNestedPublic?: boolean;
  isNotPublic?: boolean;
  isPublic?: boolean;
  isAutoLayout?: boolean;
  isExplicitLayout?: boolean;
  isLayoutSequential?: boolean;
  isAnsiClass?: boolean;
  isAutoClass?: boolean;
  isUnicodeClass?: boolean;
  isCOMObject?: boolean;
  isContextful?: boolean;
  isEnum?: boolean;
  isMarshalByRef?: boolean;
  isPrimitive?: boolean;
  isValueType?: boolean;
  isSignatureType?: boolean;
  isSecurityCritical?: boolean;
  isSecuritySafeCritical?: boolean;
  isSecurityTransparent?: boolean;
  structLayoutAttribute?: StructLayoutAttribute;
  typeInitializer?: ConstructorInfo;
  typeHandle?: RuntimeTypeHandle;
  guid?: string;
  baseType?: Type;
  isSerializable?: boolean;
  containsGenericParameters?: boolean;
  isVisible?: boolean;
  genericTypeParameters?: Type[];
  declaredConstructors?: ConstructorInfo[];
  declaredEvents?: EventInfo[];
  declaredFields?: FieldInfo[];
  declaredMembers?: MemberInfo[];
  declaredMethods?: MethodInfo[];
  declaredNestedTypes?: TypeInfo[];
  declaredProperties?: PropertyInfo[];
  implementedInterfaces?: Type[];
}

export interface Update {
  sourceId?: number;
  usuarioId?: number;
  actionTable?: string;
}

export interface UpdateAccountPasswordRequest {
  password?: string;
  confirmNewPassword?: string;
  newPassword?: string;
}

export interface UpdateAccountResponse {
  email?: string;
  nome?: string;
  avatar?: string;
  imagem?: string;
  phone?: string;
  dataNascimento?: string;
  address?: AddressResponse;
  genero?: string;
  logradouro?: string;
  cep?: string;
  cidade?: string;
  estado?: string;
  bairro?: string;
  complemento?: string;
  numero?: string;
  jsonContent?: string;
  cpf?: string;
}

export interface UpdateAccountResult {
  success?: boolean;
  message?: string;
  updatedUser?: UserDto;
}

export interface UsedCuponsResponse {
  usuario?: UsuarioDto;
  coupon?: CouponResponse;
}

export interface UsedCuponsResponsePaginatedResponse {
  success?: boolean;
  message?: string;
  item?: UsedCuponsResponse[];
  pagination?: SharedPaginatedJson;
  items?: UsedCuponsResponse[];
}

export interface User {
  id?: number;
  ativo?: boolean;
  excluido?: boolean;
  dataCriacao?: string;
  dataEdicao?: string;
  email?: string;
  username?: string;
  password?: string;
  role?: string;
  avatar?: string;
  name?: string;
  surname?: string;
  guid?: string;
  birthday?: string;
  gender?: string;
  phone?: string;
  cpf?: string;
  userRoles?: UserRole[];
}

export interface UserAccess {
  id?: number;
  usuarioId?: number;
  tableAction?: string;
  tableId?: number;
  accessType?: string;
  startDate?: string;
  endDate?: string;
  grantedBy?: number;
  note?: string;
  createdAt?: string;
}

export interface UserAddressResponse {
  relationId?: number;
  addressId?: number;
  source?: string;
  title?: string;
  street?: string;
  number?: string;
  complement?: string;
  district?: string;
  city?: string;
  state?: string;
  zipCode?: string;
  createdAt?: string;
}

export interface UserClaim {
  id?: number;
  usuarioId: number;
  claimType: string;
  claimValue: string;
  usuario?: Usuario;
}

export interface UserCourseGroupResponse {
  courseId?: number;
  courseName?: string;
  totalStudents?: number;
  completionRate?: number;
  users?: UserCourseResponseShort[];
}

export interface UserCourseGroupResponsePaginatedResponse {
  success?: boolean;
  message?: string;
  item?: UserCourseGroupResponse[];
  pagination?: PaginatedJson;
  items?: UserCourseGroupResponse[];
}

export interface UserCourseResponse {
  usuarioId?: number;
  courseId?: number;
  purchaseDate?: string;
  accessStartDate?: string;
  accessEndDate?: string;
  isActive?: boolean;
  isDeleted?: boolean;
  status?: StatusEnum;
  progress?: number;
  guid?: string;
  wasPurchase?: boolean;
  id?: number;
  statusName?: string;
}

export interface UserCourseResponseSharedApiResponse {
  success?: boolean;
  message?: string;
  item?: UserCourseResponse;
}

export interface UserCourseResponseShort {
  id?: number;
  nome?: string;
  email?: string;
  dataNascimento?: string;
  cpf?: string;
  genero?: string;
  phone?: string;
  progress?: number;
}

export interface UserCourseResponseShortPaginatedResponse {
  success?: boolean;
  message?: string;
  item?: UserCourseResponseShort[];
  pagination?: PaginatedJson;
  items?: UserCourseResponseShort[];
}

export interface UserCourseSiteRequest {
  courseId?: number;
  accessStartDate?: string;
  accessEndDate?: string;
  status?: StatusEnum;
  progress?: number;
}

export interface UserDto {
  token?: string;
}

export interface UserFavorite {
  id?: number;
  sourceId?: number;
  usuarioId?: number;
  usuario?: Usuario;
  favoriteId?: number;
  favorite?: Favorite;
  isActive?: boolean;
  isDeleted?: boolean;
}

export interface UserFavoriteRequest {
  id?: number;
  sourceId?: number;
  favoriteId?: number;
  usuarioId?: number;
}

export interface UserFavoriteResponse {
  id?: number;
  sourceId?: number;
  favoriteId?: number;
  usuarioId?: number;
}

export interface UserFavoriteResponsePaginatedResponse {
  success?: boolean;
  message?: string;
  item?: UserFavoriteResponse[];
  pagination?: PaginatedJson;
  items?: UserFavoriteResponse[];
}

export interface UserFavoriteResponseSharedApiResponse {
  success?: boolean;
  message?: string;
  item?: UserFavoriteResponse;
}

export interface UserLessonResponse {
  usuarioId?: number;
  lessonId?: number;
  purchaseDate?: string;
  accessStartDate?: string;
  accessEndDate?: string;
  isActive?: boolean;
  isDeleted?: boolean;
  status?: StatusEnum;
  progress?: number;
  lastPositionSeconds?: number;
  id?: number;
  statusName?: string;
}

export interface UserLessonResponseSharedApiResponse {
  success?: boolean;
  message?: string;
  item?: UserLessonResponse;
}

export interface UserLessonSiteRequest {
  lessonId?: number;
  accessStartDate?: string;
  accessEndDate?: string;
  status?: StatusEnum;
  progress?: number;
  lastPositionSeconds?: number;
}

export interface UserMeDto {
  avatar?: string;
  emailAddress?: string;
  phone?: string;
  email?: string;
  firstName?: string;
  id?: number;
  imagem?: string;
  isExternal?: boolean;
  lastName?: string;
  city?: string;
  zipCode?: string;
  state?: string;
  street?: string;
  district?: string;
  roles?: string[];
  role?: string;
  journeyId?: number;
  subscriptionId?: number;
  hasJourney?: boolean;
  isSubscriptionActive?: boolean;
  customerId?: string;
  courseId?: number;
  externalRef?: string;
  dataNascimento?: string;
  cpf?: string;
  genero?: string;
  jsonContent?: string;
  address?: AddressResponse;
  lojas?: LojasResponse[];
  setores?: SetoresResponse[];
  subscriptionPlanOrder?: UsuarioSubscriptionDto;
  favorites?: Record<string, number[]>;
  ordersPending?: OrderResponseUserMe[];
}

export interface UserRole {
  userId?: number;
  roleId?: number;
  user?: User;
  role?: Role;
}

export interface UserSubscription {
  id?: number;
  usuarioId?: number;
  subscriptionPlanId?: number;
  subscriptionPlan?: SubscriptionPlan;
  startDate?: string;
  endDate?: string;
  isActive?: boolean;
  isDeleted?: boolean;
  isLifetime?: boolean;
  createdAt?: string;
  updatedAt?: string;
  usuario?: Usuario;
  subscriptionId?: string;
  status?: string;
}

export interface Usuario {
  id?: number;
  ativo?: boolean;
  excluido?: boolean;
  destaque?: boolean;
  ordem?: number;
  dataCriacao?: string;
  dataEdicao?: string;
  nome?: string;
  login?: string;
  email?: string;
  password?: string;
  roleGate?: string;
  avatar?: string;
  imagem?: string;
  passwordToken?: string;
  passwordTokenExpiry?: string;
  userClaims?: UserClaim[];
  guid?: string;
  token?: string;
  tokenIsExpired?: boolean;
  dataNascimento?: string;
  genero?: string;
  logradouro?: string;
  cep?: string;
  cidade?: string;
  estado?: string;
  bairro?: string;
  complemento?: string;
  numero?: string;
  phone?: string;
  cpf?: string;
  customerId?: string;
  externalRef?: string;
  jsonContent?: string;
  lojaXUsuario?: LojaXUsuario[];
  usuarioXSetor?: UsuarioXSetor[];
  userFavorite?: UserFavorite[];
  carts?: Cart[];
  orders?: Order[];
  accesses?: UserAccess[];
  subscriptions?: UserSubscription[];
}

export interface UsuarioDirectory {
  id?: number;
  usuarioId?: number;
  directoryId?: number;
  usuario?: Usuario;
  directory?: DirectoryEntity;
}

export interface UsuarioDto {
  id?: number;
  nome?: string;
  login?: string;
  email?: string;
  password?: string;
  roleGate?: string;
  dataNascimento?: string;
  cpf?: string;
  genero?: string;
  phone?: string;
  address?: AddressResponse;
  jsonContent?: string;
  favoriteIds?: number[];
}

export interface UsuarioLoginDto {
  emailAddress?: string;
  password?: string;
}

export interface UsuarioRequest {
  id?: number;
  nome?: string;
  login?: string;
  email?: string;
  password?: string;
  roleGate?: string;
  dataNascimento?: string;
  cpf?: string;
  genero?: string;
  phone?: string;
  address?: AddressResponse;
  jsonContent?: string;
  roles?: number[];
  lojas?: number[];
  setores?: number[];
  favoriteIds?: number[];
}

export interface UsuarioResponse {
  id?: number;
  nome?: string;
  login?: string;
  email?: string;
  password?: string;
  roleGate?: string;
  dataNascimento?: string;
  cpf?: string;
  genero?: string;
  phone?: string;
  address?: AddressResponse;
  jsonContent?: string;
  favoriteIds?: number[];
  lojas?: LojasResponse[];
  setores?: SetoresResponse[];
  favorites?: FavoriteResponse[];
  roles?: string[];
}

export interface UsuarioResponsePaginatedResponse {
  success?: boolean;
  message?: string;
  item?: UsuarioResponse[];
  pagination?: SharedPaginatedJson;
  items?: UsuarioResponse[];
}

export interface UsuarioResponseSharedApiResponse {
  success?: boolean;
  message?: string;
  item?: UsuarioResponse;
}

export interface UsuarioRolesRequest {
  id?: number;
  sourceTable?: string;
  sourceId?: number;
  targetTable?: string;
  targetId?: number;
  entityKey?: string;
  relationType?: string;
  component?: string;
  tenantId?: string;
  lang?: string;
  ativo?: boolean;
  excluido?: boolean;
  destaque?: boolean;
  ordem?: number;
  dataCriacao?: string;
  dataEdicao?: string;
  titulo?: string;
  subtitulo?: string;
  descricao?: string;
  tags?: string;
  url?: string;
  slug?: string;
  jsonContent?: string;
}

export interface UsuarioSelectResponse {
  id?: number;
  nome?: string;
  avatar?: string;
  email?: string;
}

export interface UsuarioSelectResponseListApiResponse {
  success?: boolean;
  message?: string;
  item?: UsuarioSelectResponse[];
}

export interface UsuarioSubscriptionDto {
  id?: number;
  usuarioId?: number;
  subscriptionPlanId?: number;
  subscriptionPlanProviderId?: string;
  orderNumber?: string;
  subscriptionStatus?: SubscriptionStatusEnum;
  orderStatus?: OrderStatusEnum;
  createdAt?: string;
  updatedAt?: string;
  isActive?: boolean;
  subscriptionStatusName?: string;
  orderStatusName?: string;
  creditCradNumber?: string;
  creditCradBrand?: string;
  daysRemaining?: number;
  subscriptionNextDueDate?: string;
  subscriptionPaidDate?: string;
  subscriptionExpirationDate?: string;
  lastEmailSended?: string;
  price?: number;
  maxStorage?: number;
  couponId?: number;
  couponDiscount?: number;
}

export interface UsuarioXSetor {
  id?: number;
  ativo?: boolean;
  excluido?: boolean;
  destaque?: boolean;
  ordem?: number;
  dataCriacao?: string;
  dataEdicao?: string;
  titulo?: string;
  subtitulo?: string;
  descricao?: string;
  tags?: string;
  url?: string;
  slug?: string;
  jsonContent?: string;
  setorId?: number;
  setor?: Setor;
  usuarioId?: number;
  usuario?: Usuario;
}

export interface ValidationStepDto {
  label?: string;
  completed?: boolean;
  status?: string;
}

export interface VehicleTypeEnum {

}

export interface VideoRequest {
  id?: number;
  ativo?: boolean;
  excluido?: boolean;
  destaque?: boolean;
  ordem?: number;
  dataCriacao?: string;
  dataEdicao?: string;
  titulo?: string;
  subtitulo?: string;
  descricao?: string;
  tags?: string;
  url?: string;
  slug?: string;
  jsonContent?: string;
  categoriaId?: number;
}

export interface VideoResponse {
  id?: number;
  ativo?: boolean;
  excluido?: boolean;
  destaque?: boolean;
  ordem?: number;
  dataCriacao?: string;
  dataEdicao?: string;
  titulo?: string;
  subtitulo?: string;
  descricao?: string;
  tags?: string;
  url?: string;
  slug?: string;
  jsonContent?: string;
  categoriaId?: number;
}

export interface VideoResponsePaginatedResponse {
  success?: boolean;
  message?: string;
  item?: VideoResponse[];
  pagination?: SharedPaginatedJson;
  items?: VideoResponse[];
}

export interface VideoResponseSharedApiResponse {
  success?: boolean;
  message?: string;
  item?: VideoResponse;
}

export interface VideoSourceEnum {

}

export interface WorkPeriod {
  id?: number;
  ativo?: boolean;
  excluido?: boolean;
  destaque?: boolean;
  ordem?: number;
  dataCriacao?: string;
  dataEdicao?: string;
  directoryId?: number;
  directory?: DirectoryEntity;
  dayOfWeek?: DayOfWeek;
  startTime?: string;
  endTime?: string;
  duration?: string;
  pauseStartTime?: string;
  pauseEndTime?: string;
}

export interface WorkPeriodDayRequest {
  startTime?: string;
  endTime?: string;
  duration?: number;
  lunchStart?: string;
  lunchEnd?: string;
}

export interface WorkPeriodDayResponse {
  enabled?: boolean;
  startTime?: string;
  endTime?: string;
  duration?: number;
  lunchStart?: string;
  lunchEnd?: string;
}

export interface WorkPeriodDaysRequest {
  sunday?: WorkPeriodDayRequest;
  monday?: WorkPeriodDayRequest;
  tuesday?: WorkPeriodDayRequest;
  wednesday?: WorkPeriodDayRequest;
  thursday?: WorkPeriodDayRequest;
  friday?: WorkPeriodDayRequest;
  saturday?: WorkPeriodDayRequest;
}

export interface WorkPeriodRequest {
  id?: number;
  ativo?: boolean;
  excluido?: boolean;
  destaque?: boolean;
  ordem?: number;
  dataCriacao?: string;
  dataEdicao?: string;
  directoryId?: number;
  dayOfWeek?: DayOfWeek;
  dayOfWeekValue?: string;
  startTime?: string;
  endTime?: string;
  duration?: string;
  pauseStartTime?: string;
  pauseEndTime?: string;
}

export interface WorkPeriodResponse {
  id?: number;
  ativo?: boolean;
  excluido?: boolean;
  destaque?: boolean;
  ordem?: number;
  dataCriacao?: string;
  dataEdicao?: string;
  directoryId?: number;
  dayOfWeek?: DayOfWeek;
  dayOfWeekValue?: string;
  startTime?: string;
  endTime?: string;
  duration?: string;
  pauseStartTime?: string;
  pauseEndTime?: string;
}

export interface WorkPeriodResponsePaginatedResponse {
  success?: boolean;
  message?: string;
  item?: WorkPeriodResponse[];
  pagination?: PaginatedJson;
  items?: WorkPeriodResponse[];
}

export interface WorkPeriodResponseSharedApiResponse {
  success?: boolean;
  message?: string;
  item?: WorkPeriodResponse;
}