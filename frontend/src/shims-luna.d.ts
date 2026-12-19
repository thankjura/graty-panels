// Luna exposes version: 4.0.0-SNAPSHOT
declare module 'luna' {
  import type { ComponentOptionsMixin, ComputedRef, DefineComponent, InjectionKey, MaybeRefOrGetter, PublicProps, Ref, SlotsType } from 'vue';
  import type { LocationQueryRaw, RouteLocationRaw } from 'vue-router';
  import type { AxiosProgressEvent, AxiosResponse } from 'axios';
  import type { SortableEvent } from 'sortablejs';
  import type { Emitter } from 'mitt';

  export type { Emitter } from 'mitt';

  export const AssignStrategy: { readonly LEAD: "lead"; readonly COMPONENT_LEAD: "component_lead"; readonly AUTHOR: "author" };
  export const ColorStrategy: { readonly Priority: "priority"; readonly Query: "queryString" };
  export const ISSUE_PERMS: readonly ["edit", "assign", "transit", "move", "delete", "create_attachments", "create_comments", "create_worklogs", "create_issues", "view_watchers", "manage_watchers", "browse_workflow", "edit_all_comments", "edit_own_comments", "delete_all_comments", "delete_own_comments", "delete_all_attachments", "delete_own_attachments", "edit_all_worklogs", "edit_own_worklogs", "delete_all_worklogs", "delete_own_worklogs"];
  export const IconSize: { readonly ORIGINAL: "original"; readonly SMALL: "32x32"; readonly MEDIUM: "64x64"; readonly LARGE: "128x128"; readonly X_LARGE: "256x256" };
  export const IconType: { readonly ISSUE_TYPE: "issuetypes"; readonly PRIORITY: "priorities"; readonly PROJECT: "projects"; readonly AVATAR: "users" };
  export const ProjectNotificationEmailMode: { readonly FROM: "from"; readonly REPLY_TO: "reply_to" };
  export const SprintState: { readonly NEW: "new"; readonly ACTIVE: "active"; readonly COMPLETE: "complete" };
  export const StatusCategoryKey: { readonly TODO: "todo"; readonly IN_PROGRESS: "in_progress"; readonly DONE: "done" };

  export class BundleI18N implements I18N {
    strings: Ref<Record<string, string>>;
    locale: Ref<string>;
    supportedLocales: Array<string>;
    loader: (locale: string) => Promise<Record<string, string>>;
    constructor(supportedLocales: Array<string>, loader: (locale: string) => Promise<Record<string, string>>);
    loadMessages(locale: string): Promise<void>;
    t(text: string, ...args: Array<string|number>): string;
    p(text: string, params: {gender: 'male'|'female'}, ...args: Array<string|number>): string;
    n(text: string, count: number, ...args: Array<string|number>): string;
  }

  export const BusyIconComponent: DefineComponent<
    {},
    {},
    {},
    {},
    {},
    ComponentOptionsMixin,
    ComponentOptionsMixin,
    {},
    string,
    PublicProps,
    Readonly<{}>,
    {},
    SlotsType<{}>
  >;
  export const ButtonBusy: DefineComponent<
    {
      type?: "button" | "submit" | "reset"
      busy?: boolean
      disabled?: boolean
    },
    {},
    {},
    {},
    {},
    ComponentOptionsMixin,
    ComponentOptionsMixin,
    {},
    string,
    PublicProps,
    Readonly<{
      type?: "button" | "submit" | "reset"
      busy?: boolean
      disabled?: boolean
    }>,
    {},
    SlotsType<{
      default: any
    }>
  >;
  export const LoadOverlayComponent: DefineComponent<
    {
      absolute?: boolean
      dim?: boolean
    },
    {},
    {},
    {},
    {},
    ComponentOptionsMixin,
    ComponentOptionsMixin,
    {},
    string,
    PublicProps,
    Readonly<{
      absolute?: boolean
      dim?: boolean
    }>,
    {},
    SlotsType<{}>
  >;
  export const PagePaginator: DefineComponent<
    {
      busy?: boolean
      compact?: boolean
      page?: number
      maxItems?: number
      limit?: number
      total: number
    },
    {},
    {},
    {},
    {},
    ComponentOptionsMixin,
    ComponentOptionsMixin,
    {
      'setPage'(_page: number): void
    },
    'setPage',
    PublicProps,
    Readonly<{
      busy?: boolean
      compact?: boolean
      page?: number
      maxItems?: number
      limit?: number
      total: number
      onSetPage?: (_page: number) => any
    }>,
    {},
    SlotsType<{}>
  >;
  export const PopoverComponent: DefineComponent<
    {
      closeButton?: boolean
      prefferedAlign?: ALIGN[]
      group?: string
    },
    {
      toggle: (event: MouseEvent, target?: HTMLElement) => void
      show: (event: MouseEvent, target?: HTMLElement) => void
      hide: () => void
      active: boolean
    },
    {},
    {},
    {},
    ComponentOptionsMixin,
    ComponentOptionsMixin,
    {
      'hide'(): void
    },
    'hide',
    PublicProps,
    Readonly<{
      closeButton?: boolean
      prefferedAlign?: ALIGN[]
      group?: string
      onHide?: () => any
    }>,
    {},
    SlotsType<{
      default: any
    }>
  >;
  export const StatusComponent: DefineComponent<
    {
      name?: string
      category?: string
    },
    {},
    {},
    {},
    {},
    ComponentOptionsMixin,
    ComponentOptionsMixin,
    {},
    string,
    PublicProps,
    Readonly<{
      name?: string
      category?: string
    }>,
    {},
    SlotsType<{}>
  >;
  export const TogglePanel: DefineComponent<
    {
      hideActionsOnCollapse?: boolean
      initState?: boolean
      hideActionsOnHover?: boolean
      headerToggle?: boolean
      title?: string
      description?: string
      storeKey?: string
    },
    {
      expand: () => void
      collapse: () => void
      toggle: () => void
      active: boolean
    },
    {},
    {},
    {},
    ComponentOptionsMixin,
    ComponentOptionsMixin,
    {
      'toggle'(_state: boolean): void
      'show'(): void
    },
    'toggle' | 'show',
    PublicProps,
    Readonly<{
      hideActionsOnCollapse?: boolean
      initState?: boolean
      hideActionsOnHover?: boolean
      headerToggle?: boolean
      title?: string
      description?: string
      storeKey?: string
      onToggle?: (_state: boolean) => any
      onShow?: () => any
    }>,
    {},
    SlotsType<{
      title: any
      description: any
      actions: any
      default: any
    }>
  >;
  export const UserAvatarComponent: DefineComponent<
    {
      size?: IconSize
      radius?: string
      user: { id?: string | number; displayName?: string; login?: string; iconUrl?: string; }
    },
    {},
    {},
    {},
    {},
    ComponentOptionsMixin,
    ComponentOptionsMixin,
    {},
    string,
    PublicProps,
    Readonly<{
      size?: IconSize
      radius?: string
      user: { id?: string | number; displayName?: string; login?: string; iconUrl?: string; }
    }>,
    {},
    SlotsType<{}>
  >;
  export const UserLinkComponent: DefineComponent<
    {
      showIcon?: boolean
      avatarOnly?: boolean
      avatarSize?: IconSize
      user?: UserValueDto
      label?: string
    },
    {},
    {},
    {},
    {},
    ComponentOptionsMixin,
    ComponentOptionsMixin,
    {},
    string,
    PublicProps,
    Readonly<{
      showIcon?: boolean
      avatarOnly?: boolean
      avatarSize?: IconSize
      user?: UserValueDto
      label?: string
    }>,
    {},
    SlotsType<{}>
  >;
  export const BaseDialog: DefineComponent<
    {
      busy?: boolean
      showClose?: boolean
    },
    {
      show: () => void
      hide: () => void
    },
    {},
    {},
    {},
    ComponentOptionsMixin,
    ComponentOptionsMixin,
    {
      'closed'(): void
    },
    'closed',
    PublicProps,
    Readonly<{
      busy?: boolean
      showClose?: boolean
      onClosed?: () => any
    }>,
    {},
    SlotsType<{
      header: any
      default: any
      footer: any
    }>
  >;
  export const ButtonsGroupComponent: DefineComponent<
    {
      max?: number
      moreLabel?: string
      maxWidth?: number
      zIndex?: number
      group?: string
      options: DropDownGroupOption[]
    },
    {},
    {},
    {},
    {},
    ComponentOptionsMixin,
    ComponentOptionsMixin,
    {},
    string,
    PublicProps,
    Readonly<{
      max?: number
      moreLabel?: string
      maxWidth?: number
      zIndex?: number
      group?: string
      options: DropDownGroupOption[]
    }>,
    {},
    SlotsType<{}>
  >;
  export const DropDownButton: DefineComponent<
    {
      busy?: boolean
      disabled?: boolean
      maxWidth?: number
      zIndex?: number | "auto"
      toggleIcon?: boolean
      fixed?: boolean
      align?: "left" | "right" | "auto"
      cacheOptions?: boolean
      offset?: { x: number; y: number; }
      unwrapSingle?: boolean | "icon"
      singleClass?: string
      drillDown?: "auto" | "always" | "never"
      mobileFullWidth?: boolean
      headerTitle?: string
      headerSubtitle?: string
      mobileBackdrop?: boolean
      anchorSelector?: string
      group?: string
      options: DropDownGroupOption[] | OptionsGetterSync | OptionsGetterAsync
      cacheKey?: string
      layerClass?: string
    },
    {
      show: () => Promise<void>
      hide: () => void
      active: boolean
    },
    {},
    {},
    {},
    ComponentOptionsMixin,
    ComponentOptionsMixin,
    {},
    string,
    PublicProps,
    Readonly<{
      busy?: boolean
      disabled?: boolean
      maxWidth?: number
      zIndex?: number | "auto"
      toggleIcon?: boolean
      fixed?: boolean
      align?: "left" | "right" | "auto"
      cacheOptions?: boolean
      offset?: { x: number; y: number; }
      unwrapSingle?: boolean | "icon"
      singleClass?: string
      drillDown?: "auto" | "always" | "never"
      mobileFullWidth?: boolean
      headerTitle?: string
      headerSubtitle?: string
      mobileBackdrop?: boolean
      anchorSelector?: string
      group?: string
      options: DropDownGroupOption[] | OptionsGetterSync | OptionsGetterAsync
      cacheKey?: string
      layerClass?: string
    }>,
    {},
    SlotsType<{
      default: any
    }>
  >;
  export const DropDownContextMenu: DefineComponent<
    {
      maxWidth?: number
      layerClass?: string
    },
    {
      show: (options: DropDownGroupOption[] | OptionsGetterSync | OptionsGetterAsync, event: MouseEvent) => Promise<void>
      hide: () => void
    },
    {},
    {},
    {},
    ComponentOptionsMixin,
    ComponentOptionsMixin,
    {
      'closed'(): void
    },
    'closed',
    PublicProps,
    Readonly<{
      maxWidth?: number
      layerClass?: string
      onClosed?: () => any
    }>,
    {},
    SlotsType<{}>
  >;
  export const DropDownLayer: DefineComponent<
    {
      busy?: boolean
      prefferedAlign?: "left" | "right"
      maxWidth?: number
      zIndex?: number
      fixed?: boolean
      align?: "left" | "right" | "auto"
      drillDown?: "auto" | "always" | "never"
      mobileFullWidth?: boolean
      headerTitle?: string
      headerSubtitle?: string
      options?: DropDownGroupOption[]
      parentPosition?: ElemRect
    },
    {},
    {},
    {},
    {},
    ComponentOptionsMixin,
    ComponentOptionsMixin,
    {
      'clicked'(_option: DropDownOption, _event: MouseEvent): void
    },
    'clicked',
    PublicProps,
    Readonly<{
      busy?: boolean
      prefferedAlign?: "left" | "right"
      maxWidth?: number
      zIndex?: number
      fixed?: boolean
      align?: "left" | "right" | "auto"
      drillDown?: "auto" | "always" | "never"
      mobileFullWidth?: boolean
      headerTitle?: string
      headerSubtitle?: string
      options?: DropDownGroupOption[]
      parentPosition?: ElemRect
      onClicked?: (_option: DropDownOption, _event: MouseEvent) => any
    }>,
    {},
    SlotsType<{}>
  >;
  export const DropDownLayerItem: DefineComponent<
    {
      option?: DropDownOption
    },
    {},
    {},
    {},
    {},
    ComponentOptionsMixin,
    ComponentOptionsMixin,
    {},
    string,
    PublicProps,
    Readonly<{
      option?: DropDownOption
    }>,
    {},
    SlotsType<{}>
  >;
  export const CheckBoxesComponent: DefineComponent<
    {
      optionGroups: OptionsGroup<T>[]
      valueKey?: keyof T
      disabled?: boolean
      busyValue?: string | number
      emitsOnly?: boolean
      maxHeight?: string
      modelValue?: (string | number)[]
    },
    {
      focusTerm: () => void
      addValue: (opt: T) => void
      delValue: (optId: string | number) => void
    },
    {},
    {},
    {},
    ComponentOptionsMixin,
    ComponentOptionsMixin,
    {
      'select'(value: T): void
      'remove'(value: string | number): void
      'update:modelValue'(value: (string | number)[]): void
    },
    'select' | 'remove' | 'update:modelValue',
    PublicProps,
    Readonly<{
      optionGroups: OptionsGroup<T>[]
      valueKey?: keyof T
      disabled?: boolean
      busyValue?: string | number
      emitsOnly?: boolean
      maxHeight?: string
      modelValue?: (string | number)[]
      onSelect?: (value: T) => any
      onRemove?: (value: string | number) => any
      'onUpdate:modelValue'?: (value: (string | number)[]) => any
    }>,
    {},
    SlotsType<{}>
  >;
  export const ColorPickerDialog: DefineComponent<
    {
      manualInput?: boolean
      manualInputPlaceholder?: string
    },
    {
      show: (colorValue: string, elementValue: HTMLElement) => void
      colorHex: string
      visible: boolean
    },
    {},
    {},
    {},
    ComponentOptionsMixin,
    ComponentOptionsMixin,
    {
      'update'(_color: string): void
    },
    'update',
    PublicProps,
    Readonly<{
      manualInput?: boolean
      manualInputPlaceholder?: string
      onUpdate?: (_color: string) => any
    }>,
    {},
    SlotsType<{}>
  >;
  export const ColorPickerInput: DefineComponent<
    {
      modelValue?: string
    },
    {},
    {},
    {},
    {},
    ComponentOptionsMixin,
    ComponentOptionsMixin,
    {
      'update:modelValue'(value: string): void
    },
    'update:modelValue',
    PublicProps,
    Readonly<{
      modelValue?: string
      'onUpdate:modelValue'?: (value: string) => any
    }>,
    {},
    SlotsType<{
      default: any
    }>
  >;
  export const ColorPickerLayer: DefineComponent<
    {
      modelValue?: HSV
      field?: HTMLElement
      origValue?: HSV
    },
    {
      layer: HTMLDivElement
    },
    {},
    {},
    {},
    ComponentOptionsMixin,
    ComponentOptionsMixin,
    {
      'update:modelValue'(value: HSV): void
      'close'(): void
      'updated'(_hsv: HSV): void
    },
    'update:modelValue' | 'close' | 'updated',
    PublicProps,
    Readonly<{
      modelValue?: HSV
      field?: HTMLElement
      origValue?: HSV
      'onUpdate:modelValue'?: (value: HSV) => any
      onClose?: () => any
      onUpdated?: (_hsv: HSV) => any
    }>,
    {},
    SlotsType<{
      default: any
      footer: any
    }>
  >;
  export const DateTimePicker: DefineComponent<
    {
      disabled?: boolean
      max?: string | Date
      modelValue?: string
      id?: string
      withTime?: boolean
      placeholder?: string
      format?: string
      min?: string | Date
    },
    {},
    {},
    {},
    {},
    ComponentOptionsMixin,
    ComponentOptionsMixin,
    {
      'update:modelValue'(value: string): void
    },
    'update:modelValue',
    PublicProps,
    Readonly<{
      disabled?: boolean
      max?: string | Date
      modelValue?: string
      id?: string
      withTime?: boolean
      placeholder?: string
      format?: string
      min?: string | Date
      'onUpdate:modelValue'?: (value: string) => any
    }>,
    {},
    SlotsType<{}>
  >;
  export const RelativeTime: DefineComponent<
    {
      value: string
      dateOnly?: boolean
    },
    {},
    {},
    {},
    {},
    ComponentOptionsMixin,
    ComponentOptionsMixin,
    {},
    string,
    PublicProps,
    Readonly<{
      value: string
      dateOnly?: boolean
    }>,
    {},
    SlotsType<{}>
  >;
  export const DateFieldView: DefineComponent<
    {
      value?: string
    },
    {},
    {},
    {},
    {},
    ComponentOptionsMixin,
    ComponentOptionsMixin,
    {},
    string,
    PublicProps,
    Readonly<{
      value?: string
    }>,
    {},
    SlotsType<{}>
  >;
  export const DateFieldRelativeView: DefineComponent<
    {
      value?: string
    },
    {},
    {},
    {},
    {},
    ComponentOptionsMixin,
    ComponentOptionsMixin,
    {},
    string,
    PublicProps,
    Readonly<{
      value?: string
    }>,
    {},
    SlotsType<{}>
  >;
  export const DateTimeFieldView: DefineComponent<
    {
      value?: string
    },
    {},
    {},
    {},
    {},
    ComponentOptionsMixin,
    ComponentOptionsMixin,
    {},
    string,
    PublicProps,
    Readonly<{
      value?: string
    }>,
    {},
    SlotsType<{}>
  >;
  export const DateTimeFieldRelativeView: DefineComponent<
    {
      value?: string
    },
    {},
    {},
    {},
    {},
    ComponentOptionsMixin,
    ComponentOptionsMixin,
    {},
    string,
    PublicProps,
    Readonly<{
      value?: string
    }>,
    {},
    SlotsType<{}>
  >;
  export const IconSelector: DefineComponent<
    {
      disabled?: boolean
      id?: string
      canUpload?: boolean
      uploadFn?: (files: FileList, onProgress: (event: AxiosProgressEvent) => void) => Promise<unknown>
      enableClear?: boolean
      type: IconType
      modelValue?: string
    },
    {},
    {},
    {},
    {},
    ComponentOptionsMixin,
    ComponentOptionsMixin,
    {
      'update:modelValue'(value: string): void
    },
    'update:modelValue',
    PublicProps,
    Readonly<{
      disabled?: boolean
      id?: string
      canUpload?: boolean
      uploadFn?: (files: FileList, onProgress: (event: AxiosProgressEvent) => void) => Promise<unknown>
      enableClear?: boolean
      type: IconType
      modelValue?: string
      'onUpdate:modelValue'?: (value: string) => any
    }>,
    {},
    SlotsType<{}>
  >;
  export const MultiSelect: DefineComponent<
    {
      options: T[] | OptionsFunc<T, K>
      modelData?: T[]
      showIcons?: boolean
      minTagLen?: number
      suggestionKey?: keyof T
      tagLabel?: (term: string) => string
      labelKey?: keyof T
      valueKey?: keyof T & K
      id?: string
      cropSuggestions?: boolean
      iconRadius?: string
      missingIconLiteralKey?: keyof T
      missingIconColorKey?: keyof T
      suggestionsWidth?: string
      suggestionsMinWidth?: string
      placeholder?: string
      modelValue?: T[K][]
    },
    {
      addValue: (opt: T) => void
      delValue: (optId: T[K]) => void
      showLayer: () => void
      hideLayer: () => void
    },
    {},
    {},
    {},
    ComponentOptionsMixin,
    ComponentOptionsMixin,
    {
      'select'(value: T): void
      'remove'(value: T[K]): void
      'create'(value: string): void
      'update:modelValue'(value: T[K][]): void
    },
    'select' | 'remove' | 'create' | 'update:modelValue',
    PublicProps,
    Readonly<{
      options: T[] | OptionsFunc<T, K>
      modelData?: T[]
      showIcons?: boolean
      minTagLen?: number
      suggestionKey?: keyof T
      tagLabel?: (term: string) => string
      labelKey?: keyof T
      valueKey?: keyof T & K
      id?: string
      cropSuggestions?: boolean
      iconRadius?: string
      missingIconLiteralKey?: keyof T
      missingIconColorKey?: keyof T
      suggestionsWidth?: string
      suggestionsMinWidth?: string
      placeholder?: string
      modelValue?: T[K][]
      onSelect?: (value: T) => any
      onRemove?: (value: T[K]) => any
      onCreate?: (value: string) => any
      'onUpdate:modelValue'?: (value: T[K][]) => any
    }>,
    {},
    SlotsType<{}>
  >;
  export const QsInput: DefineComponent<
    {
      disabled?: boolean
      issueContext?: boolean
      maxResult?: number
      modelValue?: string
      error?: string
      initFunc?: () => Promise<QsFormData>
    },
    {},
    {},
    {},
    {},
    ComponentOptionsMixin,
    ComponentOptionsMixin,
    {
      'submit'(): void
      'update:modelValue'(value: string): void
      'update:error'(value: string): void
      'heightChanged'(): void
    },
    'submit' | 'update:modelValue' | 'update:error' | 'heightChanged',
    PublicProps,
    Readonly<{
      disabled?: boolean
      issueContext?: boolean
      maxResult?: number
      modelValue?: string
      error?: string
      initFunc?: () => Promise<QsFormData>
      onSubmit?: () => any
      'onUpdate:modelValue'?: (value: string) => any
      'onUpdate:error'?: (value: string) => any
      onHeightChanged?: () => any
    }>,
    {},
    SlotsType<{}>
  >;
  export const QuerySourceInput: DefineComponent<
    {
      qs?: string
      filterId?: number
      sourceType?: QuerySourceType
      errors?: Errors
    },
    {},
    {},
    {},
    {},
    ComponentOptionsMixin,
    ComponentOptionsMixin,
    {
      'update:qs'(value: string): void
      'update:filterId'(value: number): void
      'update:sourceType'(value: QuerySourceType): void
    },
    'update:qs' | 'update:filterId' | 'update:sourceType',
    PublicProps,
    Readonly<{
      qs?: string
      filterId?: number
      sourceType?: QuerySourceType
      errors?: Errors
      'onUpdate:qs'?: (value: string) => any
      'onUpdate:filterId'?: (value: number) => any
      'onUpdate:sourceType'?: (value: QuerySourceType) => any
    }>,
    {},
    SlotsType<{}>
  >;
  export const QsViewer: DefineComponent<
    {
      qs?: string
    },
    {},
    {},
    {},
    {},
    ComponentOptionsMixin,
    ComponentOptionsMixin,
    {},
    string,
    PublicProps,
    Readonly<{
      qs?: string
    }>,
    {},
    SlotsType<{}>
  >;
  export const SearchInput: DefineComponent<
    {
      disabled?: boolean
      clearable?: boolean
      modelValue?: string
      placeholder?: string
    },
    {},
    {},
    {},
    {},
    ComponentOptionsMixin,
    ComponentOptionsMixin,
    {
      'submit'(): void
      'update:modelValue'(value: string): void
      'clear'(): void
    },
    'submit' | 'update:modelValue' | 'clear',
    PublicProps,
    Readonly<{
      disabled?: boolean
      clearable?: boolean
      modelValue?: string
      placeholder?: string
      onSubmit?: () => any
      'onUpdate:modelValue'?: (value: string) => any
      onClear?: () => any
    }>,
    {},
    SlotsType<{}>
  >;
  export const SingleSelect: DefineComponent<
    {
      options: T[] | OptionsFunc<T, K>
      modelData?: T
      showIcons?: boolean
      minTagLen?: number
      tagLabel?: (term: string) => string
      suggestionKey?: keyof T
      valueKey?: keyof T & K
      labelKey?: keyof T | ((item: T) => string)
      name?: string
      cropSuggestions?: boolean
      disabled?: boolean
      iconRadius?: string
      missingIconLiteralKey?: keyof T
      missingIconColorKey?: keyof T
      placeholder?: string
      nullValueName?: string
      enableClear?: boolean
      suggestionsWidth?: string
      suggestionsMinWidth?: string
      id?: string
      modelValue?: T[K]
    },
    {
      setValue: (opt: T) => void
      showLayer: () => void
      hideLayer: () => void
    },
    {},
    {},
    {},
    ComponentOptionsMixin,
    ComponentOptionsMixin,
    {
      'select'(value: T): void
      'create'(value: string): void
      'update:modelValue'(value: T[K]): void
    },
    'select' | 'create' | 'update:modelValue',
    PublicProps,
    Readonly<{
      options: T[] | OptionsFunc<T, K>
      modelData?: T
      showIcons?: boolean
      minTagLen?: number
      tagLabel?: (term: string) => string
      suggestionKey?: keyof T
      valueKey?: keyof T & K
      labelKey?: keyof T | ((item: T) => string)
      name?: string
      cropSuggestions?: boolean
      disabled?: boolean
      iconRadius?: string
      missingIconLiteralKey?: keyof T
      missingIconColorKey?: keyof T
      placeholder?: string
      nullValueName?: string
      enableClear?: boolean
      suggestionsWidth?: string
      suggestionsMinWidth?: string
      id?: string
      modelValue?: T[K]
      onSelect?: (value: T) => any
      onCreate?: (value: string) => any
      'onUpdate:modelValue'?: (value: T[K]) => any
    }>,
    {},
    SlotsType<{}>
  >;
  export const SliderTrack: DefineComponent<
    {
      max?: number
      min?: number
      step?: number
      modelValue?: number
    },
    {},
    {},
    {},
    {},
    ComponentOptionsMixin,
    ComponentOptionsMixin,
    {
      'update:modelValue'(value: number): void
    },
    'update:modelValue',
    PublicProps,
    Readonly<{
      max?: number
      min?: number
      step?: number
      modelValue?: number
      'onUpdate:modelValue'?: (value: number) => any
    }>,
    {},
    SlotsType<{}>
  >;
  export const SortableList: DefineComponent<
    {
      showIcons?: boolean
      removable?: boolean
      emitsOnly?: boolean
      busy?: boolean
      options?: T[]
      labelKey?: keyof T
      valueKey?: keyof T & K
      modelValue?: T[K][]
    },
    {},
    {},
    {},
    {},
    ComponentOptionsMixin,
    ComponentOptionsMixin,
    {
      'updated'(_value: T[K][]): void
      'moved'(_optionId: T[K], _prevOptionId: T[K]): void
      'removed'(_optionId: T[K]): void
      'update:modelValue'(value: T[K][]): void
    },
    'updated' | 'moved' | 'removed' | 'update:modelValue',
    PublicProps,
    Readonly<{
      showIcons?: boolean
      removable?: boolean
      emitsOnly?: boolean
      busy?: boolean
      options?: T[]
      labelKey?: keyof T
      valueKey?: keyof T & K
      modelValue?: T[K][]
      onUpdated?: (_value: T[K][]) => any
      onMoved?: (_optionId: T[K], _prevOptionId: T[K]) => any
      onRemoved?: (_optionId: T[K]) => any
      'onUpdate:modelValue'?: (value: T[K][]) => any
    }>,
    {},
    SlotsType<{}>
  >;
  export const SortableSelect: DefineComponent<
    {
      id?: string
      showIcons?: boolean
      options: T[] | OptionsFunc<T, K>
      labelKey?: keyof T
      suggestionKey?: keyof T
      valueKey?: keyof T & K
      modelData?: T[]
      placeholder?: string
      modelValue?: T[K][]
    },
    {},
    {},
    {},
    {},
    ComponentOptionsMixin,
    ComponentOptionsMixin,
    {
      'updated'(_value: T[K][]): void
      'update:modelValue'(value: T[K][]): void
    },
    'updated' | 'update:modelValue',
    PublicProps,
    Readonly<{
      id?: string
      showIcons?: boolean
      options: T[] | OptionsFunc<T, K>
      labelKey?: keyof T
      suggestionKey?: keyof T
      valueKey?: keyof T & K
      modelData?: T[]
      placeholder?: string
      modelValue?: T[K][]
      onUpdated?: (_value: T[K][]) => any
      'onUpdate:modelValue'?: (value: T[K][]) => any
    }>,
    {},
    SlotsType<{}>
  >;
  export const SuggestionIconComponent: DefineComponent<
    {
      option?: T
      missingIconLiteralKey?: keyof T
      missingIconColorKey?: keyof T
      iconRadius?: string
      alwaysShowFallback?: boolean
    },
    {},
    {},
    {},
    {},
    ComponentOptionsMixin,
    ComponentOptionsMixin,
    {},
    string,
    PublicProps,
    Readonly<{
      option?: T
      missingIconLiteralKey?: keyof T
      missingIconColorKey?: keyof T
      iconRadius?: string
      alwaysShowFallback?: boolean
    }>,
    {},
    SlotsType<{}>
  >;
  export const SuggestionsComponent: DefineComponent<
    {
      suggestions: T[]
      showIcons?: boolean
      term?: string
      field?: HTMLElement
      tag?: string
      valueKey: keyof T
      suggestionKey?: keyof T | ((item: T) => string)
      cropSuggestions: boolean
      iconRadius?: string
      missingIconLiteralKey?: keyof T
      missingIconColorKey?: keyof T
      width?: string
      minWidth?: string
      anchorSelector?: string
      fieldOffset?: number
      fullWidthMargin?: number
      rightMargin?: number
      tagLabel?: (term: string) => string
    },
    {
      focusNext: (event?: KeyboardEvent) => void
      updatePosition: () => void
    },
    {},
    {},
    {},
    ComponentOptionsMixin,
    ComponentOptionsMixin,
    {
      'hide'(): void
      'select'(value: T): void
      'create'(value: string): void
    },
    'hide' | 'select' | 'create',
    PublicProps,
    Readonly<{
      suggestions: T[]
      showIcons?: boolean
      term?: string
      field?: HTMLElement
      tag?: string
      valueKey: keyof T
      suggestionKey?: keyof T | ((item: T) => string)
      cropSuggestions: boolean
      iconRadius?: string
      missingIconLiteralKey?: keyof T
      missingIconColorKey?: keyof T
      width?: string
      minWidth?: string
      anchorSelector?: string
      fieldOffset?: number
      fullWidthMargin?: number
      rightMargin?: number
      tagLabel?: (term: string) => string
      onHide?: () => any
      onSelect?: (value: T) => any
      onCreate?: (value: string) => any
    }>,
    {},
    SlotsType<{}>
  >;
  export const MarkdownEditor: DefineComponent<
    {
      modelValue?: string
    },
    {},
    {},
    {},
    {},
    ComponentOptionsMixin,
    ComponentOptionsMixin,
    {
      'update:modelValue'(value: string): void
    },
    'update:modelValue',
    PublicProps,
    Readonly<{
      modelValue?: string
      'onUpdate:modelValue'?: (value: string) => any
    }>,
    {},
    SlotsType<{}>
  >;
  export const MarkdownViewer: DefineComponent<
    {
      value?: string
    },
    {},
    {},
    {},
    {},
    ComponentOptionsMixin,
    ComponentOptionsMixin,
    {},
    string,
    PublicProps,
    Readonly<{
      value?: string
    }>,
    {},
    SlotsType<{}>
  >;
  export const ProgressBar: DefineComponent<
    {
      busy?: boolean
      total?: number
      value?: number
    },
    {},
    {},
    {},
    {},
    ComponentOptionsMixin,
    ComponentOptionsMixin,
    {},
    string,
    PublicProps,
    Readonly<{
      busy?: boolean
      total?: number
      value?: number
    }>,
    {},
    SlotsType<{}>
  >;
  export const ProgressComponent: DefineComponent<
    {
      total: number
      value: number
    },
    {},
    {},
    {},
    {},
    ComponentOptionsMixin,
    ComponentOptionsMixin,
    {},
    string,
    PublicProps,
    Readonly<{
      total: number
      value: number
    }>,
    {},
    SlotsType<{}>
  >;
  export const ImageViewer: DefineComponent<
    {},
    {
      show: (imagesData: ImageItem[], idx?: number) => void
    },
    {},
    {},
    {},
    ComponentOptionsMixin,
    ComponentOptionsMixin,
    {},
    string,
    PublicProps,
    Readonly<{}>,
    {},
    SlotsType<{}>
  >;
  export const CopyToBufferButton: DefineComponent<
    {
      value?: string
    },
    {},
    {},
    {},
    {},
    ComponentOptionsMixin,
    ComponentOptionsMixin,
    {},
    string,
    PublicProps,
    Readonly<{
      value?: string
    }>,
    {},
    SlotsType<{}>
  >;
  export const ToggleComponent: DefineComponent<
    {
      busy?: boolean
      disabled?: boolean
      manual?: boolean
      modelValue?: boolean
      id?: string
    },
    {},
    {},
    {},
    {},
    ComponentOptionsMixin,
    ComponentOptionsMixin,
    {
      'toggle'(_val: boolean): void
      'update:modelValue'(value: boolean): void
    },
    'toggle' | 'update:modelValue',
    PublicProps,
    Readonly<{
      busy?: boolean
      disabled?: boolean
      manual?: boolean
      modelValue?: boolean
      id?: string
      onToggle?: (_val: boolean) => any
      'onUpdate:modelValue'?: (value: boolean) => any
    }>,
    {},
    SlotsType<{}>
  >;
  export const InputNumber: DefineComponent<
    {
      modelValue?: number
      placeholder?: string
      step?: number
      disabled?: boolean
      label?: string
      max?: number
      min?: number
      unit?: string
    },
    {},
    {},
    {},
    {},
    ComponentOptionsMixin,
    ComponentOptionsMixin,
    {
      'update:modelValue'(value: number): void
    },
    'update:modelValue',
    PublicProps,
    Readonly<{
      modelValue?: number
      placeholder?: string
      step?: number
      disabled?: boolean
      label?: string
      max?: number
      min?: number
      unit?: string
      'onUpdate:modelValue'?: (value: number) => any
    }>,
    {},
    SlotsType<{}>
  >;
  export const SortableTable: DefineComponent<
    {
      group?: string
    },
    {},
    {},
    {},
    {},
    ComponentOptionsMixin,
    ComponentOptionsMixin,
    {
      'updated'(_event: SortableEvent): void
      'changed'(_event: SortableEvent): void
      'dragStart'(_event: SortableEvent): void
      'dragEnd'(_event: SortableEvent): void
    },
    'updated' | 'changed' | 'dragStart' | 'dragEnd',
    PublicProps,
    Readonly<{
      group?: string
      onUpdated?: (_event: SortableEvent) => any
      onChanged?: (_event: SortableEvent) => any
      onDragStart?: (_event: SortableEvent) => any
      onDragEnd?: (_event: SortableEvent) => any
    }>,
    {},
    SlotsType<{
      header: any
      default: any
      footer: any
    }>
  >;
  export const SwitchButtons: DefineComponent<
    {
      index?: number
    },
    {
      calcStyles: () => void
    },
    {},
    {},
    {},
    ComponentOptionsMixin,
    ComponentOptionsMixin,
    {},
    string,
    PublicProps,
    Readonly<{
      index?: number
    }>,
    {},
    SlotsType<{
      default: any
    }>
  >;
  export const FieldMockup: DefineComponent<
    {
      multiline?: boolean
    },
    {},
    {},
    {},
    {},
    ComponentOptionsMixin,
    ComponentOptionsMixin,
    {},
    string,
    PublicProps,
    Readonly<{
      multiline?: boolean
    }>,
    {},
    SlotsType<{
      default: any
    }>
  >;
  export const ReportMockup: DefineComponent<
    {},
    {},
    {},
    {},
    {},
    ComponentOptionsMixin,
    ComponentOptionsMixin,
    {},
    string,
    PublicProps,
    Readonly<{}>,
    {},
    SlotsType<{
      default: any
    }>
  >;
  export const IssueColumnsEditor: DefineComponent<
    {
      label?: string
      modelValue?: IssueColumnConfig[]
      error?: string
      showHeader?: boolean
      fields?: (IssueFieldInfoTypeDto | IssueFieldInfoDto)[]
      fallbackFields?: IssueColumnFallbackField[]
      showPresets?: boolean
      showHeaderToggle?: boolean
      showPreview?: boolean
      previewShowActions?: boolean
    },
    {},
    {},
    {},
    {},
    ComponentOptionsMixin,
    ComponentOptionsMixin,
    {
      'update:modelValue'(value: IssueColumnConfig[]): void
      'updated'(_columns: IssueColumnConfig[]): void
      'update:showHeader'(value: boolean): void
      'presetApplied'(_preset: "default" | "links"): void
    },
    'update:modelValue' | 'updated' | 'update:showHeader' | 'presetApplied',
    PublicProps,
    Readonly<{
      label?: string
      modelValue?: IssueColumnConfig[]
      error?: string
      showHeader?: boolean
      fields?: (IssueFieldInfoTypeDto | IssueFieldInfoDto)[]
      fallbackFields?: IssueColumnFallbackField[]
      showPresets?: boolean
      showHeaderToggle?: boolean
      showPreview?: boolean
      previewShowActions?: boolean
      'onUpdate:modelValue'?: (value: IssueColumnConfig[]) => any
      onUpdated?: (_columns: IssueColumnConfig[]) => any
      'onUpdate:showHeader'?: (value: boolean) => any
      onPresetApplied?: (_preset: "default" | "links") => any
    }>,
    {},
    SlotsType<{
      options: any
    }>
  >;
  export const IssueColumnsTable: DefineComponent<
    {
      showHeader?: boolean
      columns?: IssueColumnConfig[]
      fields: IssueFieldInfoDto[]
      issues: IssueDto[]
    },
    {
      scrollToTop: () => void
    },
    {},
    {},
    {},
    ComponentOptionsMixin,
    ComponentOptionsMixin,
    {},
    string,
    PublicProps,
    Readonly<{
      showHeader?: boolean
      columns?: IssueColumnConfig[]
      fields: IssueFieldInfoDto[]
      issues: IssueDto[]
    }>,
    {},
    SlotsType<{}>
  >;
  export const DurationValue: DefineComponent<
    {
      format?: ProjectDurationDisplayFormat
      value?: string
      projectKey?: string
      seconds?: number
      empty?: string
    },
    {},
    {},
    {},
    {},
    ComponentOptionsMixin,
    ComponentOptionsMixin,
    {},
    string,
    PublicProps,
    Readonly<{
      format?: ProjectDurationDisplayFormat
      value?: string
      projectKey?: string
      seconds?: number
      empty?: string
    }>,
    {},
    SlotsType<{}>
  >;
  export const IssueRefFieldView: DefineComponent<
    {
      value?: IssueValueDto
    },
    {},
    {},
    {},
    {},
    ComponentOptionsMixin,
    ComponentOptionsMixin,
    {},
    string,
    PublicProps,
    Readonly<{
      value?: IssueValueDto
    }>,
    {},
    SlotsType<{}>
  >;
  export const IssueRefFieldEdit: DefineComponent<
    {
      modelValue?: string
      field: IssueFieldDto
      params?: IssueRefFormParams<IssueValueDto>
    },
    {},
    {},
    {},
    {},
    ComponentOptionsMixin,
    ComponentOptionsMixin,
    {
      'update:modelValue'(value: string): void
    },
    'update:modelValue',
    PublicProps,
    Readonly<{
      modelValue?: string
      field: IssueFieldDto
      params?: IssueRefFormParams<IssueValueDto>
      'onUpdate:modelValue'?: (value: string) => any
    }>,
    {},
    SlotsType<{}>
  >;
  export const MultiIssueRefFieldView: DefineComponent<
    {
      value?: IssueValueDto[]
    },
    {},
    {},
    {},
    {},
    ComponentOptionsMixin,
    ComponentOptionsMixin,
    {},
    string,
    PublicProps,
    Readonly<{
      value?: IssueValueDto[]
    }>,
    {},
    SlotsType<{}>
  >;
  export const MultiIssueRefFieldEdit: DefineComponent<
    {
      modelValue?: string[]
      field: IssueFieldDto
      params?: IssueRefFormParams<IssueValueDto[]>
    },
    {},
    {},
    {},
    {},
    ComponentOptionsMixin,
    ComponentOptionsMixin,
    {
      'update:modelValue'(value: string[]): void
    },
    'update:modelValue',
    PublicProps,
    Readonly<{
      modelValue?: string[]
      field: IssueFieldDto
      params?: IssueRefFormParams<IssueValueDto[]>
      'onUpdate:modelValue'?: (value: string[]) => any
    }>,
    {},
    SlotsType<{}>
  >;

  export const $i18n: typeof BundleI18N;
  export const $notify: NotifyComponentInterface;
  export const $bus: Emitter<BusEvents>;
  export const usePageTitle: (source: MaybeRefOrGetter<string | null | undefined>) => void;
  export const RouteNames: { readonly home: "home"; readonly dashboard: "dashboard"; readonly dashboards: "dashboards"; readonly navigator: "navigator"; readonly bulkAction: "bulkAction"; readonly bulkActionProgress: "bulkActionProgress"; readonly projects: "projects"; readonly project: { readonly root: "projectRoot"; readonly project: "project"; readonly summary: "projectSummary"; readonly issues: "projectIssues"; readonly activity: "projectActivity"; readonly reports: "projectReports"; readonly settings: { readonly root: "projectSettingsRoot"; readonly settings: "projectSettings"; readonly summary: "projectSettingsSummary"; readonly details: "projectSettingsDetails"; readonly users: "projectSettingsUsers"; readonly permissions: "projectSettingsPermissions"; readonly issueTypes: "projectSettingsIssueTypes"; readonly notifications: "projectSettingsNotifications"; readonly priorities: "projectSettingsPriorities"; readonly components: "projectSettingsComponents"; readonly versions: "projectSettingsVersions"; readonly resolutions: "projectSettingsResolutions"; readonly indexing: "projectSettingsIndexing"; readonly calendar: "projectSettingsCalendar"; readonly timeTracking: "projectSettingsTimeTracking"; readonly delete: "projectSettingsDelete" } }; readonly login: "login"; readonly logout: "logout"; readonly profile: "profile"; readonly searchFilters: "searchFilters"; readonly issue: "issue"; readonly agile: { readonly boards: "agileBoards"; readonly view: "agileBoardView"; readonly backlog: "agileBoardBacklog"; readonly reports: "agileBoardReports"; readonly settings: "agileBoardSettings" }; readonly admin: { readonly admin: "admin"; readonly users: { readonly users: "adminUsers"; readonly list: "adminUserList"; readonly user: "adminUser"; readonly roles: "adminUserRoles" }; readonly groups: "adminGroups"; readonly issueTypes: "adminIssueTypes"; readonly issueTypeSchemas: "adminIssueTypeSchemas"; readonly priorities: "adminPriorities"; readonly prioritySchemas: "adminPrioritySchemas"; readonly resolutions: "adminResolutions"; readonly resolutionSchemas: "adminResolutionSchemas"; readonly statuses: "adminStatuses"; readonly workflows: "adminWorkflows"; readonly workflowSchemas: "adminWorkflowSchemas"; readonly projects: "adminProjects"; readonly projectTemplates: "adminProjectTemplates"; readonly archivedProjects: "adminArchivedProjects"; readonly projectRoles: "adminProjectRoles"; readonly workCalendars: "adminWorkCalendars"; readonly customFields: "adminCustomFields"; readonly systemFields: "adminSystemFields"; readonly screens: "adminScreens"; readonly screenSchemas: "adminScreenSchemas"; readonly issueTypeScreenSchemas: "adminIssueTypeScreenSchemas"; readonly permissionSchemas: "adminPermissionSchemas"; readonly outgoingMailServers: "adminOutgoingMailServers"; readonly outgoingMailQueue: "adminOutgoingMailQueue"; readonly incomingMailServers: "adminIncomingMailServers"; readonly messageHandlers: "adminMessageHandlers"; readonly notificationSchemas: "adminNotificationSchemas"; readonly themes: "adminThemes"; readonly fieldLayouts: "adminFieldLayouts"; readonly fieldLayoutSchemas: "adminFieldLayoutSchemas"; readonly globalPermissions: "adminGlobalPermissions"; readonly tokens: "adminTokens"; readonly properties: "adminProperties"; readonly timeTracking: "adminTimeTracking"; readonly feedback: "adminFeedback"; readonly defaultDashboard: "adminDefaultDashboard"; readonly systemInfo: "adminSystemInfo"; readonly plugins: "adminPlugins"; readonly scheduler: "adminScheduler"; readonly issueLinkTypes: "adminIssueLinkTypes"; readonly directories: "adminDirectories"; readonly indexing: "adminIndexing"; readonly backup: "adminBackup"; readonly projectImport: "adminProjectImport"; readonly logging: "adminLogging"; readonly ranking: "adminRanking"; readonly docs: "adminDocs"; readonly license: "adminLicense"; readonly icons: "adminIcons"; readonly eventTypes: "adminEventTypes"; readonly mailTester: "adminMailTester"; readonly cluster: "adminCluster" }; readonly restDocs: "restDocs"; readonly mcpDocs: "mcpDocs"; readonly maintenance: "maintenance" };
  export const Injections: { issueKey: InjectionKey<Ref<string, string>>; issueFormValues: InjectionKey<Ref<Record<string, FieldValue>, Record<string, FieldValue>>>; selectedIssues: InjectionKey<ComputedRef<Array<IssueDto>>>; project: InjectionKey<Ref<ProjectInfoDto, ProjectInfoDto>>; board: InjectionKey<Ref<BoardDto, BoardDto>>; dashboardContext: InjectionKey<ComputedRef<DashboardRuntimeContext>>; workflowAction: InjectionKey<Ref<WorkflowActionDto, WorkflowActionDto>>; workflowFuncType: InjectionKey<Ref<WorkflowFunctionType, WorkflowFunctionType>>; workflowActionFunc: InjectionKey<Ref<WorkflowFunctionDescriptorDto, WorkflowFunctionDescriptorDto>>; };
  export const projectService: ProjectService;
  export const issueTypeService: IssueTypeService;
  export const queryService: QueryService;
  export const fieldService: FieldService;
  export const issueEventService: IssueEventService;
  export const IconSize: { readonly ORIGINAL: "original"; readonly SMALL: "32x32"; readonly MEDIUM: "64x64"; readonly LARGE: "128x128"; readonly X_LARGE: "256x256" };
  export const IconType: { readonly ISSUE_TYPE: "issuetypes"; readonly PRIORITY: "priorities"; readonly PROJECT: "projects"; readonly AVATAR: "users" };
  export const dateUtils: { formatDateTime: (value: string | Date | number | null | undefined, opts?: { seconds?: boolean; timeZone?: string; format?: string; }) => string; formatDateOnly: (value: string | Date | number | null | undefined, timeZoneOrOpts?: string | { timeZone?: string; format?: string; }) => string; formatTimeOnly: (value: string | Date | number | null | undefined, timeZoneOrOpts?: string | { timeZone?: string; seconds?: boolean; format?: string; }) => string; toIsoDate: (value: string | Date | number | null | undefined, timeZone?: string) => string; getDateFormat: () => string; getTimeFormat: (seconds?: boolean) => string; getDateTimeFormat: (seconds?: boolean) => string; getDateTimeInputFormat: () => string; getUserTimeZone: () => string; };
  export const issueColumnsUtils: { parseIssueColumns: (raw?: string | Array<IssueColumnConfig> | null, fallback?: Array<IssueColumnConfig>) => Array<IssueColumnConfig>; serializeIssueColumns: (columns: Array<IssueColumnConfig>) => string; extractIssueColumnFieldIds: (columns: Array<IssueColumnConfig>) => Array<string>; DEFAULT_ISSUE_COLUMNS: Array<IssueColumnConfig>; LINKS_STYLE_ISSUE_COLUMNS: Array<IssueColumnConfig>; };

  export interface AttachmentDto {
      id: number,
      author: UserInfoDto,
      created: string,
      fileName: string,
      fileUrl: string,
      fileSize: number,
      mimeType: string,
      thumbName: string,
      thumbUrl: string,
  }
  export interface BaseOption {
      //name: string;
      [key: string]: any;
  }
  export interface BlueprintBoardNodeDto {
      code: string;
      name: string;
      type: string;
      columnCount: number;
  }
  export interface BlueprintCompositionDto {
      defaultKey: string;
      defaultName: string;
      defaultDescription: string | null;
      defaultCategory: string;
      defaultCopySchemas: boolean;
      issueTypes: Array<BlueprintIssueTypeNodeDto>;
      workflows: Array<BlueprintWorkflowNodeDto>;
      screens: Array<BlueprintScreenNodeDto>;
      fieldLayouts: Array<BlueprintFieldLayoutNodeDto>;
      customFields: Array<BlueprintCustomFieldNodeDto>;
      boards: Array<BlueprintBoardNodeDto>;
      hasPermissionSchema: boolean;
      hasNotificationSchema: boolean;
      hasGroupsInPermissions: boolean;
      hasSampleDataProfile: boolean;
  }
  export interface BlueprintCustomFieldNodeDto {
      code: string;
      name: string;
      fieldTypeKey: string | null;
      missingFieldType: boolean;
  }
  export interface BlueprintFieldLayoutNodeDto {
      code: string;
      name: string;
      requiredFieldCount: number;
  }
  export interface BlueprintFilterSpec {
      excludedIssueTypes: Array<string>;
      excludedWorkflows: Array<string>;
      excludedTransitions: Array<string>;
      excludedTransitionScreens: Array<string>;
      excludedWorkflowFunctions: Array<string>;
      excludedCustomFields: Array<string>;
      excludedScreens: Array<string>;
      excludedFieldLayouts: Array<string>;
      excludedBoards: Array<string>;
      includePermissionSchema: boolean;
      includeNotificationSchema: boolean;
      includeGroupsInPermissions: boolean;
      includeUsersInPermissions: boolean;
      includeBoards: boolean;
      includeSampleDataProfile: boolean;
  }
  export interface BlueprintFunctionNodeDto {
      id: string;
      functionKey: string;
      type: "condition" | "validator" | "postfunction" | string;
      name: string;
      className: string;
      pluginKey: string | null;
      pluginName: string | null;
      missingPluginModule: boolean;
  }
  export interface BlueprintIssueTypeNodeDto {
      code: string;
      name: string;
      subtask: boolean;
  }
  export interface BlueprintScreenNodeDto {
      code: string;
      name: string;
      fieldCount: number;
  }
  export interface BlueprintTransitionNodeDto {
      id: string;
      transitionKey: string;
      name: string;
      initial: boolean;
      screenCode: string | null;
      screenName: string | null;
      conditions: Array<BlueprintFunctionNodeDto>;
      validators: Array<BlueprintFunctionNodeDto>;
      postfunctions: Array<BlueprintFunctionNodeDto>;
  }
  export interface BlueprintWorkflowNodeDto {
      code: string;
      name: string;
      transitions: Array<BlueprintTransitionNodeDto>;
  }
  export interface BoardColumnDto {
      id: number,
      name: string,
      statusIds: Array<number>,
  }
  export interface BoardDto extends BoardInfoDto {
      filterId: number,
      columns: Array<BoardColumnDto>,
      filters: Array<BoardFilterDto>,
      rankField: IssueFieldInfoDto,
      cardColorStrategy?: ColorStrategy,
      cardColorPreset?: CardColorPresetDto,
      cardExtraFieldShowNames: boolean,
      cardExtraFieldIds: Array<string>,
      cardExtraFields: Array<IssueFieldInfoDto>,
      detailViewFieldIds: Array<string>,
      detailViewFields: Array<IssueFieldInfoDto>,
      doneLimitDays: number,
      activeSprints: Array<SprintInfoDto>,
  }
  export interface BoardFilterDto {
      id: number,
      name: string,
      description: string,
      queryString: string,
  }
  export interface BoardInfoDto extends BoardValueDto, SharedObjectDto {
      description: string,
      author: UserInfoDto,
  }
  export interface BoardTreeDto {
      id: number;
      name: string;
      type: string;
      filterQuery: string;
      columns: Array<{ name: string; statusIds: Array<number> }>;
      quickFilterCount: number;
  }
  export interface BoardValueDto {
      id: number,
      name: string,
      type: BoardType,
  }
  export interface CalendarTreeDto {
      id: number;
      name: string;
      projectOwned: boolean;
  }
  export interface CardColorDto {
      id: number,
      value: string,
      color: string,
  }
  export interface CardColorPresetDto {
      strategy: string,
      colors: Array<CardColorDto>,
  }
  export interface ClauseValue {
      value: string,
      displayValue: string,
  }
  export interface CustomFieldTreeDto {
      id: string;
      name: string;
      fieldTypeKey: string | null;
      fieldTypeName: string | null;
      projectScoped: boolean;
  }
  export interface DashboardRuntimeContext {
      dashboardId: number,
      tabId: number,
      tabName: string,
      variables: Array<DashboardVariableDto>,
      variableTypes: Array<DashboardVariableTypeDto>,
      values: Record<string, Array<string>>,
      options: Record<string, Array<DashboardVariableOptionDto>>,
      ready: boolean,
      revision: number,
  }
  export interface DashboardVariableDto {
      name: string,
      label: string,
      type: string,
      multi: boolean,
      required: boolean,
      showLabel?: boolean,
      defaultValues: Array<string>,
  }
  export interface DashboardVariableOptionDto {
      value: string,
      label: string,
      description?: string | null,
      iconUrl?: string | null,
  }
  export interface DashboardVariableTypeDto {
      key: string,
      defaultName: string,
      label: string,
      valueType?: string | null,
  }
  export interface DeleteResult {
      count: number
  }
  export interface DictionaryOverrides {
      issueTypes: Record<string, number>;
      priorities: Record<string, number>;
      statuses: Record<string, number>;
      resolutions: Record<string, number>;
  }
  export interface DropDownGroupOption {
      id: ID,
      label?: string;
      options: Array<DropDownOption>;
      className?: string,
  }
  export interface DropDownOption {
      id: ID,
      label: string;
      iconUrl?: string;
      iconTitle?: string;
      iconName?: string;
      badgeIcon?: string;
      badgeTitle?: string;
      badgeClass?: string;
      route?: RouteLocationRaw,
      href?: string;
      /** Link target for `route`/`href` options, e.g. `_blank` to open in a new tab. */
      target?: string;
      cb?: (option: DropDownOption, event: MouseEvent) => boolean|undefined|void;
      children?: Array<DropDownGroupOption>;
      childrenLayerClass?: string;
      /** When drill-down mode is active, automatically start inside this option's children. */
      initialOpen?: boolean;
      className?: string,
      title?: string,
      selected?: boolean,
  }
  export interface ElemRect {
    x: number,
    y: number,
    width: number,
    height: number
  }
  export interface Errors {
      [key: string]: string
  }
  export interface FieldContextPayload {
      name: string,
      description: string | null,
      projectIds: Array<number>,
      issueTypeIds: Array<number>,
      defaultValue?: unknown,
  }
  export interface FieldItemDto {
      id: string;
      name: string;
      custom: boolean;
      fieldTypeName: string | null;
  }
  export interface FieldLayoutSchemaDto extends FieldLayoutValueDto {
      description: string,
      defaultLayout: FieldLayoutValueDto,
      entries: Array<FieldLayoutSchemaEntryDto>
  }
  export interface FieldLayoutSchemaEntryDto {
      issueType: IssueTypeValueDto,
      fieldLayout: FieldLayoutValueDto,
  }
  export interface FieldLayoutTreeDto {
      id: number;
      name: string;
      description: string | null;
      requiredFields: Array<FieldItemDto>;
  }
  export interface FieldLayoutValueDto {
      id: number,
      name: string,
      description: string,
  }
  export interface FieldSearcherDescriptorDto {
      key: string,
      name: string,
      description?: string,
  }
  export interface FieldService {
    getById: (id: string) => Promise<AxiosResponse<IssueFieldResolvedDto>>
    getCustomFields: (includeBroken: boolean) => Promise<AxiosResponse<Array<IssueFieldInfoTypeDto>>>
    getStatisticFields: () => Promise<AxiosResponse<Array<IssueFieldInfoDto>>>
    getRankFields: () => Promise<AxiosResponse<Array<IssueFieldInfoDto>>>
    getBulkEditableFields: () => Promise<AxiosResponse<Array<IssueFieldInfoDto>>>
    getSystemFields: () => Promise<AxiosResponse<Array<IssueFieldDto>>>
    getSystemFieldById: (id: string) => Promise<AxiosResponse<IssueFieldDto>>
    updateSystemFieldRenders: (id: string, renders: Partial<IssueFieldDto>) => Promise<AxiosResponse<IssueFieldDto>>
    getAllFields: (includeBroken: boolean, force?: boolean) => Promise<AxiosResponse<Array<IssueFieldInfoTypeDto>>>
    createCustomField: (name: string | null, description: string | null, fieldType: string | null) => Promise<AxiosResponse<IssueFieldDto>>
    updateCustomField: (id: string, name: string | null, description?: string | null, searcher?: string | null) => Promise<AxiosResponse<IssueFieldResolvedDto>>
    updateFieldRenders: (id: string, renders: Partial<IssueFieldDto>) => Promise<AxiosResponse<IssueFieldResolvedDto>>
    deleteCustomField: (id: string) => Promise<AxiosResponse<DeleteResult>>
    getFieldTypes: () => Promise<AxiosResponse<Array<FieldTypeDescriptorDto>>>
    getFieldSearchers: (fieldId: string) => Promise<AxiosResponse<Array<FieldSearcherDescriptorDto>>>
    createFieldContext: (fieldId: string, context: FieldContextPayload | Partial<IssueFieldContextDto>) => Promise<AxiosResponse<IssueFieldResolvedDto>>
    updateFieldContext: (fieldId: string, contextId: number, context: FieldContextPayload | Partial<IssueFieldContextDto>) => Promise<AxiosResponse<IssueFieldResolvedDto>>
    copyFieldContext: (fieldId: string, contextId: number, context: FieldContextPayload) => Promise<AxiosResponse<IssueFieldResolvedDto>>
    deleteFieldContext: (fieldId: string, contextId: number) => Promise<AxiosResponse<IssueFieldResolvedDto>>
    updateContextConfig: (fieldId: string, contextId: number, config: IssueRefConfig | Record<string, unknown> | null) => Promise<AxiosResponse<IssueFieldResolvedDto>>
    issueRefSuggestions: (fieldId: string, query: IssueRefSuggestionQuery) => Promise<Array<IssueValueDto>>
    getOptions: (fieldId: string, contextId: number) => Promise<AxiosResponse<Array<Option<number>>>>
    createOption: (fieldId: string, contextId: number, option: Partial<Option<number>>) => Promise<AxiosResponse<Option<number>>>
    updateOption: (fieldId: string, contextId: number, optionId: number | string, option: Partial<Option<number>>) => Promise<AxiosResponse<Option<number>>>
    deleteOption: (fieldId: string, contextId: number, optionId: number) => Promise<AxiosResponse<DeleteResult>>
    moveOption: (fieldId: string, contextId: number, optionId: number, prevOptionId: number | null) => Promise<AxiosResponse<Array<Option<number>>>>
    moveTreeOption: (fieldId: string, contextId: number, optionId: number, parentId: number | null, prevOptionId: number | null) => Promise<AxiosResponse<Array<Option<number>>>>
    getTreeOptions: (fieldId: string) => Promise<AxiosResponse<Array<Option<number>>>>
  }
  export interface FieldTypeDescriptorDto {
      key: string,
      name: string,
      description?: string,
      previewComponent?: string | null,
      /** Key of the providing plugin; null for built-in types. */
      pluginKey?: string | null,
      pluginName?: string | null,
      navigatorComponents?: Array<string>,
      viewComponents?: Array<string>,
      formComponents?: Array<string>,
  }
  export interface I18N {
      locale: Ref<string>,
      loadMessages(locale: string): Promise<void>,
      supportedLocales: Array<string>,
      t(text: string, ...args: Array<string|number>): string,
      p(text: string, params: Record<string, any>, ...args: Array<string|number>): string,
      n(text: string, count: number, ...args: Array<string|number>): string,
  }
  export interface ImageItem {
    id: number,
    name: string,
    description?: string,
    imageUrl: string,
    thumbUrl?: string,
  }
  export interface IssueColumnConfig {
      fields: Array<string>;
      title?: string | null;
      hideHeader?: boolean;
      align?: IssueColumnAlign;
  }
  export interface IssueColumnFallbackField {
      id: string;
      name: string;
      system?: boolean;
  }
  export interface IssueDto {
      id: number,
      key: string,
      summary?: string,
      issueType?: IssueTypeValueDto,
      project?: ProjectValueDto,
      parent?: IssueValueDto,
      assignee?: UserValueDto,
      author?: UserValueDto,
      priority?: PriorityValueDto,
      estimate?: string,
      timeLeft?: string,
      timeSpent?: string,
      status?: StatusValueDto,
      statusCategory?: StatusCategory,
      description?: string,
      created?: string,
      updated?: string,
      resolvedAt?: string | null,
      resolution?: {id: number, name: string} | null,
      components?: Array<{id: number, name: string}> | null,
      fixVersions?: Array<{id: number, name: string}> | null,
      affectedVersions?: Array<{id: number, name: string}> | null,
      sprint?: SprintValueDto,
      rank?: string,
      labels?: Array<string>,
      watchers?: WatchersInfo,
      perms?: Array<IssuePermKey>,
      color?: string,
      [customField: `f${number}`]: FieldValue
  }
  export interface IssueEventService {
    getAll: (force?: boolean) => Promise<AxiosResponse<Array<IssueEventType>>>;
    create: (request: IssueEventTypeRequest) => Promise<AxiosResponse<IssueEventType>>;
    update: (eventTypeId: number, request: IssueEventTypeRequest) => Promise<AxiosResponse<IssueEventType>>;
    delete: (eventTypeId: number) => Promise<AxiosResponse<DeleteResult>>;
  }
  export interface IssueEventType {
      id: number,
      name: string,
      description: string | null,
      baseEventTypeId: number,
      systemEvent: boolean,
      notificationDelivery: NotificationDelivery,
      mailTemplate: string | null,
  }
  export interface IssueEventTypeRequest {
      name?: string,
      description?: string,
      baseEventTypeId?: number,
      notificationDelivery?: NotificationDelivery,
      mailTemplate?: string | null,
  }
  export interface IssueFieldContextDto {
      id: number,
      name: string,
      description: string | null,
      projectIds: Array<number>,
      issueTypeIds: Array<number>,
      options: Array<Option<number>>,
      /** type specific settings of the context, e.g. {@link IssueRefConfig} */
      config?: Record<string, unknown>,
  }
  export interface IssueFieldContextResolvedDto extends IssueFieldContextDto {
      projects: Array<ProjectInfoDto>,
      issueTypes: Array<IssueTypeDto>,
      defaultViewValue?: FieldValue,
      defaultEditValue?: FieldValue,
      formParams: unknown,
  }
  export interface IssueFieldDto extends IssueFieldInfoTypeDto {
      formComponents?: Array<string>,
      viewComponents?: Array<string>,
      navigatorComponents?: Array<string>,
      optionsComponent?: string,
  }
  export interface IssueFieldInfoDto {
      id: keyof IssueDto,
      name: string,
      description: string,
      systemField: boolean,
      viewComponent?: string,
      navigatorComponent?: string,
      formComponent?: string,
  }
  export interface IssueFieldInfoTypeDto extends IssueFieldInfoDto {
      fieldTypeKey: string,
      fieldTypeName: string,
      searcherKey: string | null,
      searcherName: string | null,
      valid: boolean,
      /** Key of the providing plugin; null for system and built-in custom fields. */
      pluginKey?: string | null,
      pluginName?: string | null,
  }
  export interface IssueFieldResolvedDto extends IssueFieldDto {
      contexts: Array<IssueFieldContextResolvedDto>,
  }
  export interface IssueRefConfig {
      mode?: IssueRefMode,
      scope: IssueRefScope,
      projectIds: Array<number>,
      issueTypeIds: Array<number>,
      jql: string | null,
  }
  export interface IssueRefFormParams<V> {
      value: V | null,
      projectId: number | null,
      issueTypeId: number | null,
  }
  export interface IssueRefSuggestionQuery {
      term?: string | null,
      issueKey?: string | null,
      projectId?: number | null,
      issueTypeId?: number | null,
      excludes?: Array<string>,
      limit?: number,
  }
  export interface IssueTypeDto extends IssueTypeValueDto {
      iconPath: string,
      description?: string,
      code?: string | null,
  }
  export interface IssueTypeSchemaDto extends IssueTypeScreenSchemaValueDto {
      description?: string,
      issueTypes: Array<IssueTypeDto>,
  }
  export interface IssueTypeScreenSchemaDto extends IssueTypeScreenSchemaValueDto {
      description?: string | null,
      defaultScreenSchema: ScreenSchemaValueDto,
      entries: {
          [key: number]: ScreenSchemaValueDto
      },
      assignedIssueTypesMap: {[key: number]: IssueTypeValueDto}
  }
  export interface IssueTypeScreenSchemaValueDto {
      id: number,
      name: string,
  }
  export interface IssueTypeService {
    create: (name: string | null, description: string | null, subtask: boolean, iconPath?: string | null, code?: string | null) => Promise<AxiosResponse<IssueTypeDto>>
    update: (id: number, name: string | null, description?: string | null, iconPath?: string | null, code?: string | null) => Promise<AxiosResponse<IssueTypeDto>>
    getById: (id: number) => Promise<AxiosResponse<IssueTypeDto>>
    search: (params: SearchQuery, excludes?: Array<number>) => Promise<AxiosResponse<SearchResult<IssueTypeDto>>>
    getAll: () => Promise<AxiosResponse<Array<IssueTypeDto>>>
    delete: (id: number) => Promise<AxiosResponse<DeleteResult>>
    getSchema: (id: number) => Promise<AxiosResponse<IssueTypeSchemaDto>>
    searchSchemas: (params: SearchQuery, excludes?: Array<number>) => Promise<AxiosResponse<SearchResult<IssueTypeSchemaDto>>>
    createSchema: (name?: string | null, description?: string | null, issueTypes?: Array<number>) => Promise<AxiosResponse<IssueTypeSchemaDto>>
    updateSchema: (id: number, name?: string | null, description?: string | null, issueTypes?: Array<number>) => Promise<AxiosResponse<IssueTypeSchemaDto>>
    copySchema: (id: number, name?: string | null) => Promise<AxiosResponse<IssueTypeSchemaDto>>
    deleteSchema: (id: number) => Promise<AxiosResponse<DeleteResult>>
  }
  export interface IssueTypeValueDto {
      id: number,
      name: string,
      subtask?: boolean,
      iconUrl: string | null,
      iconClass?: string,
  }
  export interface IssueValueDto {
      id: number,
      key: string,
      summary: string,
      iconTypeUrl: string,
  }
  export interface NodeLink {
      id: string,
      name: string,
      tooltip?: string,
      badge?: string,
      source: NodePort,
      target: NodePort,
  }
  export interface NodeModel {
      id: number,
      position: Position,
      name: string,
      className?: string,
      startNode: boolean,
      leftPorts: number,
      topPorts: number,
      rightPorts: number,
      bottomPorts: number,
  }
  export interface NodePort {
      nodeId: number,
      direction: Direction|null,
      index: number,
  }
  export interface NotificationSchemaValueDto {
      id: number,
      name: string,
      description: string|null,
  }
  export interface NotificationTreeSummaryDto {
      schemaId: number | null;
      schemaName: string | null;
      roleCount: number;
      groupCount: number;
      userCount: number;
  }
  export interface NotifyComponentInterface {
      info: (title: string, body?: string, closable?: boolean) => void;
      warn: (title: string, body?: string, closable?: boolean) => void;
      ok: (title: string, body?: string, closable?: boolean) => void;
      error: (title: string, body?: string, closable?: boolean) => void;
  }
  export interface Option<T extends ID> {
      id: T,
      name: string,
      iconUrl?: string,
      iconClass?: string,
      altName?: string,
      parentId?: number | null,
      selectable?: boolean,
      fullPath?: string,
      ancestorIds?: Array<number>,
  }
  export interface OptionsGroup<T extends BaseOption> {
      id: ID,
      label?: string,
      options: Array<T>
  }
  export interface OutgoingMailServerOption {
      id: number,
      name: string,
      fromEmail: string,
      subjectPrefix?: string | null,
      defaultServer: boolean,
  }
  export interface ParseResult {
      valid: boolean,
      errorMessage: string | null,
      errors: Array<QueryParseError>
  }
  export interface PermissionSchemaValueDto {
      id: number,
      name: string,
      description: string|null,
  }
  export interface PermissionTreeSummaryDto {
      schemaId: number | null;
      schemaName: string | null;
      roleCount: number;
      groupCount: number;
      userCount: number;
  }
  export interface PlannedBoardDto {
      sourceBoardId: number | null;
      sourceName: string;
      targetName: string;
      boardType: string;
      sourceFilterQuery: string;
      targetFilterQuery: string;
      queryRewrittenCleanly: boolean;
      columnNames: Array<string>;
  }
  export interface PlannedCalendarDto {
      mode: CalendarCopyMode;
      sourceCalendarId: number | null;
      sourceCalendarName: string | null;
      resultingCalendarName: string | null;
      projectOwnedSource: boolean;
  }
  export interface PlannedDictionaryDto {
      kind: "ISSUE_TYPE" | "STATUS" | "PRIORITY" | "RESOLUTION" | string;
      code: string | null;
      requestedName: string;
      resolution: "REUSE" | "CREATE" | string;
      existingId: number | null;
      existingName: string | null;
      overridden: boolean;
  }
  export interface PlannedFieldContextDto {
      fieldId: string;
      fieldName: string;
      contextId: number;
      contextName: string;
  }
  export interface PlannedRoleMembersDto {
      enabled: boolean;
      roleCount: number;
      userCount: number;
      groupCount: number;
  }
  export interface PlannedSchemaDto {
      type: ProjectSchemaType;
      supportsRecursive: boolean;
      mode: SchemaCopyMode;
      recursive: boolean;
      sourceSchemaId: number | null;
      sourceSchemaName: string | null;
      resultingSchemaName: string | null;
      nestedWorkflowCount: number;
      nestedScreenSchemaCount: number;
      nestedScreenCount: number;
      nestedFieldLayoutCount: number;
  }
  export interface Position {
      x: number,
      y: number,
  }
  export interface PriorityDto extends PriorityValueDto {
      iconPath?: string,
      position: number,
      code?: string | null,
  }
  export interface PrioritySchemaDto extends PrioritySchemaValueDto {
      description?: string,
      priorities: Array<PriorityDto>,
  }
  export interface PrioritySchemaValueDto {
      id: number,
      name: string,
  }
  export interface PriorityValueDto {
      id: number,
      name: string,
      description: string,
      iconUrl: string,
  }
  export interface ProjectCreateWizardRequest {
      key: string | null;
      name: string | null;
      description?: string | null;
      iconPath?: string | null;
      leadId?: number | null;
      source: {
          type: ProjectCreationSourceType;
          projectKey?: string | null;
          projectId?: number | null;
          templateKey?: string | null;
      };
      copySchemas?: boolean;
      advancedSchemas?: Partial<Record<ProjectSchemaType, SchemaCopyOption>> | null;
      extras?: ProjectCreationExtras;
      dictionaryOverrides?: DictionaryOverrides;
      pluginParams?: Record<string, unknown>;
      sampleData?: {
          count: number;
      } | null;
  }
  export interface ProjectCreationExtras {
      boards: boolean;
      fieldContexts: boolean;
      calendar: CalendarCopyMode;
      projectSettings: boolean;
      roleMembers: boolean;
      pluginData: boolean;
  }
  export interface ProjectCreationPlanDto {
      sourceType: ProjectCreationSourceType;
      sourceProject: ProjectInfoDto | null;
      templateKey: string | null;
      templateVersion: number | null;
      targetProjectKey: string;
      targetProjectName: string;
      resolvedLead: UserInfoDto | null;
      autoAssignCreatorAdminAccess: boolean;
      schemas: Array<PlannedSchemaDto>;
      dictionaries: Array<PlannedDictionaryDto>;
      boards: Array<PlannedBoardDto>;
      fieldContexts: Array<PlannedFieldContextDto>;
      calendar: PlannedCalendarDto | null;
      roleMembers: PlannedRoleMembersDto | null;
      warnings: Array<string>;
  }
  export interface ProjectCreationResponseDto extends ProjectWithSchemas {
      primaryBoardId: number | null;
      sampleDataTaskId: string | null;
      templateKey: string | null;
      templateVersion: number | null;
      createdFromProjectId: number | null;
  }
  export interface ProjectDto extends ProjectInfoDto {
      lead: UserValueDto,
      created: string,
      iconPath?: string,
      assignStrategy: AssignStrategy,
      canAdmin: boolean,
      missingRequiredSchemas?: boolean,
  }
  export interface ProjectInfoDto extends ProjectValueDto {
      description?: string,
      archived?: boolean,
      archivedDate?: string,
  }
  export interface ProjectKeyChange {
      oldKey: string,
      newKey: string,
      actorId: number,
      actorName: string,
      changedAt: string,
      state: "PENDING" | "RUNNING" | "FAILED" | "DONE",
      taskId: string | null,
  }
  export interface ProjectMembersDto {
      projectRoles: Array<ProjectRole>,
      usersMap: {
          [key: number]: Array<UserInfoDto>
      },
      groupsMap: {
          [key: number]: Array<string>
      },
  }
  export interface ProjectRole {
      id: number,
      name: string,
      description?: string
  }
  export interface ProjectSchemasIds {
      issueTypeSchemaId: number | null,
      resolutionSchemaId: number | null,
      issueTypeScreenSchemaId: number | null,
      fieldLayoutSchemaId: number | null,
      prioritySchemaId: number | null,
      workflowSchemaId: number|null,
      permissionSchemaId: number|null,
      notificationSchemaId: number|null,
      outgoingMailServerId?: number | null,
      notificationEmail?: string | null,
      notificationEmailMode?: ProjectNotificationEmailMode,
      notificationSubjectPrefix?: string | null,
  }
  export interface ProjectSearchQuery extends SearchQuery {
      state?: 'active' | 'archived' | 'any'
  }
  export interface ProjectService {
    renameKey: (id: number, expectedKey: string, key: string) => Promise<AxiosResponse<ProjectWithSchemas>>
    keyHistory: (id: number) => Promise<AxiosResponse<ProjectKeyChange[]>>
    keyIssueCount: (id: number) => Promise<AxiosResponse<number>>
    retryKeyIndex: (id: number) => Promise<AxiosResponse<void>>
    create: (key: string | null, name: string | null, description?: string | null, iconPath?: string | null) => Promise<AxiosResponse<ProjectWithSchemas>>
    createWithWizard: (request: ProjectCreateWizardRequest) => Promise<AxiosResponse<ProjectCreationResponseDto>>
    previewCreate: (request: ProjectCreateWizardRequest) => Promise<AxiosResponse<ProjectCreationPlanDto>>
    getCopyableProjects: () => Promise<AxiosResponse<Array<ProjectInfoDto>>>
    getTemplateTree: (key: string) => Promise<AxiosResponse<ProjectTemplateTreeDto>>
    getBlueprintComposition: (key: string) => Promise<AxiosResponse<BlueprintCompositionDto>>
    saveAsTemplateToCatalog: (key: string, data: SaveProjectAsTemplateRequest) => Promise<AxiosResponse<ProjectTemplateInfoDto>>
    downloadAsTemplateArchive: (key: string, data: SaveProjectAsTemplateRequest) => Promise<AxiosResponse<Blob>>
    getSampleDataTaskStatus: (key: string, taskId: string) => Promise<AxiosResponse<SampleDataTaskStatusDto>>
    cancelSampleDataTask: (key: string, taskId: string) => Promise<AxiosResponse<SampleDataTaskStatusDto>>
    patch: (key: string, data: Partial<ProjectWithSchemaIdsDto> & {leadId?: number}) => Promise<AxiosResponse<ProjectWithSchemas>>
    get: (keyOrId: string|number) => Promise<AxiosResponse<ProjectDto>>
    getWithSchemas: (key: string) => Promise<AxiosResponse<ProjectWithSchemas>>
    getAll: () => Promise<AxiosResponse<Array<ProjectValueDto>>>
    search: (params: ProjectSearchQuery, excludes?: Array<string|number>, isAdmin?: boolean) => Promise<AxiosResponse<SearchResult<ProjectInfoDto>>>
    delete: (key: string) => Promise<AxiosResponse<DeleteResult>>
    getMembers: (key: string) => Promise<AxiosResponse<ProjectMembersDto>>
    addMembers: (key: string, roles: Array<number>, groups: Array<string>, users: Array<string>) => Promise<AxiosResponse<ProjectMembersDto>>
    removeUser: (key: string, role: number, userName: string) => Promise<AxiosResponse<ProjectMembersDto>>
    removeGroup: (key: string, role: number, groupName: string) => Promise<AxiosResponse<ProjectMembersDto>>
    removeRole: (key: string, role: number) => Promise<AxiosResponse<ProjectMembersDto>>
  }
  export interface ProjectTemplateInfoDto {
      key: string;
      version: number;
      name: string;
      description: string | null;
      category: string | null;
      iconUrl: string;
      iconPath: string | null;
      source: ProjectTemplateSource;
      pluginKey: string | null;
      pluginName: string | null;
      defaultCopySchemas: boolean;
      hidden: boolean;
      formComponent: string | null;
      previewComponent: string | null;
      defaultLead?: UserInfoDto | null;
      worklogDateMode?: ProjectWorklogDateMode;
  }
  export interface ProjectTemplateTreeDto {
      project: ProjectInfoDto;
      schemas: Record<string, SchemaSummaryDto>;
      issueTypes: Array<IssueTypeDto>;
      defaultIssueTypeId: number | null;
      priorities: Array<PriorityDto>;
      defaultPriorityId: number | null;
      resolutions: Array<ResolutionItemDto>;
      statuses: Array<StatusDto>;
      workflows: Array<WorkflowTreeDto>;
      workflowMappings: WorkflowMappingSummaryDto;
      screens: Array<ScreenTreeDto>;
      fieldLayouts: Array<FieldLayoutTreeDto>;
      customFields: Array<CustomFieldTreeDto>;
      boards: Array<BoardTreeDto>;
      calendar: CalendarTreeDto | null;
      roleMembers: RoleMembersTreeDto;
      permissions: PermissionTreeSummaryDto;
      notifications: NotificationTreeSummaryDto;
      worklogDateMode?: ProjectWorklogDateMode;
  }
  export interface ProjectValueDto {
      id: number,
      key: string,
      name: string,
      iconUrl: string,
      inaccessible?: boolean,
  }
  export interface ProjectWithSchemaIdsDto extends ProjectDto, ProjectSchemasIds {}
  export interface ProjectWithSchemas extends ProjectDto {
      resolutionSchemaId?: number | null,
      fieldLayoutSchema: FieldLayoutSchemaDto | null,
      issueTypeSchema: IssueTypeSchemaDto | null,
      issueTypeScreenSchema: IssueTypeScreenSchemaDto | null,
      prioritySchema: PrioritySchemaDto | null,
      workflowSchema: WorkflowSchemaDto | null,
      permissionSchema: PermissionSchemaValueDto | null,
      notificationSchema: NotificationSchemaValueDto | null,
      outgoingMailServer?: OutgoingMailServerOption | null,
      notificationEmail?: string | null,
      notificationEmailMode?: ProjectNotificationEmailMode,
      notificationSubjectPrefix?: string | null,
  }
  export interface QsFormData {
      searchers: Array<QuerySearcherDto>,
      sorters: Array<QuerySorterDto>,
      functions: Array<QueryFunctionDto>,
  }
  export interface QueryFunctionDto {
      functionName: string,
      value: string,
      list: boolean,
      valueType: string
  }
  export interface QueryParseError {
      line: number,
      position: number,
      message: string
  }
  export interface QueryRepresentation {
      valid: boolean,
      searchers: Array<SearcherRepresentation>,
      sorters: Array<SortRepresentationDto>,
  }
  export interface QuerySearcherDto {
      id: string,
      name: string,
      nameQs: string,
      valueType: string,
      allowedOperators: Array<QueryOperator>,
      supportBasicSearch: boolean,
  }
  export interface QueryService {
    parseQuery: (qs: string, issueContext?: boolean) => Promise<AxiosResponse<ParseResult>>
    getQsData: (issueContext?: boolean) => Promise<AxiosResponse<QsFormData>>
    getSuggestions: (fieldName: string, term: string | null, excludes: Array<string>) => Promise<AxiosResponse<Array<ClauseValue>>>
    getSuggestionsForType: (valueType: string, term: string | null, excludes: Array<string>) => Promise<AxiosResponse<Array<ClauseValue>>>
    transformQuery: (qs: string) => Promise<AxiosResponse<QueryRepresentation>>
    transformSearcher: (fieldId: string, params: any) => Promise<AxiosResponse<SearcherRepresentation>>
  }
  export interface QuerySorterDto {
      id: string,
      name: string,
      label: string,
  }
  export interface ResolutionItemDto {
      id: number;
      code: string | null;
      name: string;
      description: string | null;
  }
  export interface ResponseError {
      status: number,
      reason: string,
      errors: Errors,
      worklogLimit?: WorklogLimitErrorInfo,
  }
  export interface RoleMemberEntryDto {
      id: number;
      name: string;
      userCount: number;
      groupCount: number;
  }
  export interface RoleMembersTreeDto {
      roleCount: number;
      userCount: number;
      groupCount: number;
      roles: Array<RoleMemberEntryDto>;
  }
  export interface SampleDataTaskStatusDto {
      taskId: string;
      projectKey: string;
      mode: "GENERATE" | string;
      phase: SampleDataPhase | string;
      running: boolean;
      cancelRequested: boolean;
      progressPercent: number;
      processed: number;
      total: number;
      errorMessage: string | null;
  }
  export interface SaveProjectAsTemplateRequest {
      mode: "SAVE" | "DOWNLOAD";
      key?: string | null;
      name?: string | null;
      description?: string | null;
      category?: string | null;
      defaultCopySchemas?: boolean;
      filter?: BlueprintFilterSpec | null;
      worklogDateMode?: ProjectWorklogDateMode | null;
  }
  export interface SchemaCopyOption {
      mode: SchemaCopyMode;
      recursive: boolean;
  }
  export interface SchemaSummaryDto {
      id: number | null;
      name: string | null;
      supportsRecursive: boolean;
  }
  export interface ScreenSchemaValueDto {
      id: number,
      name: string,
  }
  export interface ScreenTabTreeDto {
      id: number;
      name: string;
      fields: Array<FieldItemDto>;
  }
  export interface ScreenTreeDto {
      id: number;
      name: string;
      description: string | null;
      tabs: Array<ScreenTabTreeDto>;
  }
  export interface ScreenValueDto {
      id: number,
      name: string,
      description: string,
  }
  export interface SearchFilterValueDto {
      id: number,
      name: string,
      queryString: string,
  }
  export interface SearchQuery extends LocationQueryRaw {
      term?: string,
      page?: number,
      limit?: number,
  }
  export interface SearchResult<T> {
      total: number,
      results: Array<T>,
      page: number,
      limit: number,
  }
  export interface SearcherRepresentation {
      id: string,
      name: string,
      qsFragment: string,
      viewLabel: string,
      formComponent: string,
      formValue: any,
  }
  export interface ShareEntryDto  {
      users: Array<UserValueDto>;
      userIds: Array<number>;
      groupNames: Array<string>;
  }
  export interface SharedObjectDto {
      editAccess: boolean,
      viewAccess: boolean,
      viewPerms: ShareEntryDto,
      editPerms: ShareEntryDto,
  }
  export interface SortRepresentationDto {
      id: string,
      name: string,
      asc: boolean,
      label: string,
  }
  export interface SprintInfoDto extends SprintValueDto {
      goal: string,
      startDate: string,
      displayName: string,
      finishDate: string,
      boardId: number,
  }
  export interface SprintValueDto {
      id: number,
      name: string,
      state: SprintState,
  }
  export interface StatusCategory {
      key: StatusCategoryKey,
      name: string,
  }
  export interface StatusDto extends StatusValueDto {
      description: string,
      category: StatusCategory,
      code?: string | null,
  }
  export interface StatusValueDto {
      id: number,
      name: string,
      categoryKey: StatusCategoryKey,
  }
  export interface TransitionTreeDto {
      id: number;
      name: string;
      initial: boolean;
      sourceStatusIds: Array<number>;
      targetStatusId: number;
      screenId: number | null;
      screenName: string | null;
      conditions: Array<WorkflowFunctionItemDto>;
      validators: Array<WorkflowFunctionItemDto>;
      postfunctions: Array<WorkflowFunctionItemDto>;
  }
  export interface UserActivityDto {
      navigatorQs: string | null,
      navigatorFilterId: number | null,
      lastVisitedIssuesIds: Array<number>,
      lastVisitedProjectIds: Array<number>,
      navigatorColumns: Array<IssueFieldInfoDto>,
      lastVisitedFilters: Array<SearchFilterValueDto>,
      lastVisitedBoardIds: Array<number>,
  }
  export interface UserFavorites {
      userId: number,
      filterIds: Array<number>,
      boardIds: Array<number>,
  }
  export interface UserInfoDto extends UserValueDto {
      gender: Gender,
  }
  export interface UserProfileDto extends UserInfoDto {
      activity: UserActivityDto,
      favorites: UserFavorites,
      admin: boolean,
      canCreateProject?: boolean,
      name: string,
      lastName: string,
      locale: string,
      timeZone?: string | null,
      effectiveTimeZone?: string,
      defaultTimeZone?: string,
      dateFormat?: string | null,
      effectiveDateFormat?: string,
      defaultDateFormat?: string,
      timeFormat?: string | null,
      effectiveTimeFormat?: string,
      defaultTimeFormat?: string,
      allowUserDateTimeFormatOverride?: boolean,
      dashboardId: number,
      external: boolean,
  }
  export interface UserValueDto {
      id: number,
      login: string,
      displayName: string,
      email: string,
      iconUrl: string,
      active: boolean,
      name: string,
  }
  export interface WatchersInfo {
      count: number,
  }
  export interface WorkflowActionConditionGroup {
      id: string,
      condition: WorkflowActionFunction | null,
      items: Array<WorkflowActionConditionGroup> | null,
      operator: ConditionOperator,
  }
  export interface WorkflowActionDto extends WorkflowActionValueDto {
      sourceStatusIds: Array<number>,
      targetStatusId: number,
      screen: ScreenValueDto|null,
      validators: Array<WorkflowActionFunction>,
      conditions: WorkflowActionConditionGroup,
      postfunctions: Array<WorkflowActionFunction>,
  }
  export interface WorkflowActionFunction extends WorkflowFunctionDescriptorDto {
      id: string,
      params: null | WorkflowFunctionParams,
      viewParams: null | WorkflowFunctionViewParams,
  }
  export interface WorkflowActionValueDto {
      id: number,
      name: string,
      screenId: number|null,
  }
  export interface WorkflowFunctionDescriptorDto {
      name: string,
      description: string,
      className: string,
      allowMultiple: boolean,
      system?: boolean,
      viewComponent: string | null,
      formComponent: string | null,
      pluginKey?: string | null,
      pluginName?: string | null,
  }
  export interface WorkflowFunctionItemDto {
      id: string;
      type: "condition" | "validator" | "postfunction" | string;
      name: string;
      description: string | null;
      className: string;
      system: boolean;
      pluginKey: string | null;
      pluginName: string | null;
  }
  export interface WorkflowFunctionParams {
      [key: string]: string
  }
  export interface WorkflowFunctionViewParams {
      [key: string]: any
  }
  export interface WorkflowMappingEntryDto {
      issueTypeId: number;
      issueTypeName: string;
      issueTypeIconUrl: string;
      workflowId: number;
      workflowName: string;
  }
  export interface WorkflowMappingSummaryDto {
      defaultWorkflowId: number | null;
      defaultWorkflowName: string | null;
      entries: Array<WorkflowMappingEntryDto>;
  }
  export interface WorkflowSchemaDto extends WorkflowSchemaValueDto {
      defaultWorkflow: WorkflowValueDto,
      entries: Array<WorkflowSchemaEntryDto>,
      active: boolean,
  }
  export interface WorkflowSchemaEntryDto {
      issueType: IssueTypeValueDto,
      workflow: WorkflowValueDto,
  }
  export interface WorkflowSchemaValueDto {
      id: number,
      originalId: number | null,
      name: string,
      description: string|null,
      workflowIds: Array<number>,
      active?: boolean,
  }
  export interface WorkflowTreeDto {
      id: number;
      name: string;
      description: string | null;
      diagram: WorkflowViewResponse & { name?: string };
      transitions: Array<TransitionTreeDto>;
  }
  export interface WorkflowValueDto {
      id: number,
      name: string,
      description: string|null,
      originalId: number|null,
  }
  export interface WorkflowViewResponse {
      nodes: Array<NodeModel>,
      links: Array<NodeLink>,
  }
  export interface WorklogDto {
      id: number,
      author: UserValueDto,
      created: string
      updater: UserValueDto|null,
      updated: string|null,
      startDate: string,
      workDate?: string | null,
      timeSpent: string,
      comment: string|null,
      extensions?: Record<string, unknown>,
      editable?: boolean|null,
      deletable?: boolean|null,
  }
  export interface WorklogLimitErrorInfo {
      code: 'DAILY_LIMIT_EXCEEDED',
      action: 'block' | 'offer_split',
      date: string,
      limitSeconds: number,
      alreadyLoggedSeconds: number,
      requestedSeconds: number,
      remainingSeconds: number,
      defaultChunkSeconds: number,
  }
  export type ALIGN = 'top' | 'left' | 'bottom' | 'right';
  export type AssignStrategy = typeof AssignStrategy[keyof typeof AssignStrategy];
  export type BoardType = 'kanban'|'scrum';
  export type BusEvents = {
      'dropdown.cache.invalidate': {location: string},
      'issue.updated': {issue: IssueDto, fields?: Array<string>, initiator?: string},
      'issue.created': {issue: IssueDto, initiator?: string},
      'issue.deleted': {issue: IssueDto},
      'issue.worklog.created': {worklog: WorklogDto},
      'issue.worklog.updated': {worklog: WorklogDto},
      'issue.attachment.added': {issueKey: string, attachments: Array<AttachmentDto>, initiator: string},
      'action.create_comment': {issue: IssueDto},
      // opens the create issue dialog; values: field id -> initial value in the format of the create request
      'action.create_issue': {project?: string, issueType?: number, values?: Record<string, unknown>, initiator?: string},
      'action.create_link': {issueKey: string, initiator?: string},
      'action.move_issue': {issue: IssueDto, initiator?: string},
      'action.create_subtask': {issueKey: string, issueType?: number, initiator?: string},
      'action.edit_issue': {issueKey: string, fields?: Array<string>, initiator?: string},
      'action.assign_issue': {issue: IssueDto, fields?: Array<string>, initiator?: string},
      'action.delete_issue': {issue: IssueDto, initiator?: string},
      'action.transit_issue': {issueKey: string, actionId: number, showDialog: boolean, fields?: Array<string>, initiator?: string, cb?: (issue: IssueDto) => void},
      'action.edit_worklog': {issueKey: string, worklog: WorklogDto},
      'action.create_worklog': {issueKey: string},
      'action.open_activity_tab': {tabId: string},
      'action.edit_field': {issueKey: string, fieldId: string},
      'action.custom': {name: string, issue?: IssueDto, initiator?: string, params: Record<string, string>},
      // workflow
      'workflow.edit_condition': {condGroup: WorkflowActionConditionGroup},
      'workflow.remove_condition': {condGroup: WorkflowActionConditionGroup},
      'workflow.add_condition': {condGroup: WorkflowActionConditionGroup},
      // user
      'user.login.required': {resolve?: (user: UserProfileDto) => void, reject?: () => void},
      'user.self.updated': {user: UserProfileDto},
      // size
      'site.theme.switched': {theme: 'dark'|'light'}

      // project
      'project.updated': {project: ProjectWithSchemas},

      // filters
      'search_filter.deleted': {searchFilterId: number}

      // popovers
      'popover.show': {event: MouseEvent, group: string, target?: Element, id: string},

      // panels
      'panel.event': {event: MouseEvent, name: string, panelId: string, actionId: string},

      // users
      'user.panel.show': {loginOrId: string|number},

      // feedback
      'feedback.settings.updated': {enabled: boolean},
  }
  export type CalendarCopyMode = "NONE" | "SHARE" | "COPY";
  export type ColorStrategy = typeof ColorStrategy[keyof typeof ColorStrategy];
  export type ConditionOperator = "and" | "or";
  export type Direction = 'left' | 'right' | 'top' | 'bottom';
  export type DurationDisplayFormat = 'standard' | 'decimal_hours';
  export type FieldValue = string | null | undefined | object | Array<string>;
  export type Gender = 'male' | 'female';
  export type HSV = { h: number, s: number, v: number, a?: number };
  export type ID = string|number;
  export type IconSize = typeof IconSize[keyof typeof IconSize];
  export type IconType = typeof IconType[keyof typeof IconType];
  export type IssueColumnAlign = 'left' | 'center' | 'right';
  export type IssuePermKey = typeof ISSUE_PERMS[number];
  export type IssueRefMode = 'BASIC' | 'QUERY';
  export type IssueRefScope = 'ANY' | 'SAME_PROJECT' | 'PROJECTS';
  export type NotificationDelivery = "DIGEST" | "SEPARATE";
  export type OptionsFunc<T extends BaseOption, K extends keyof T = 'id'> = (term: string | null, selected: Array<T[K]>) => Promise<Array<T>>;
  export type OptionsGetterAsync = () => Promise<DropDownGroupOption[]>
  export type OptionsGetterSync = () => DropDownGroupOption[]
  export type ProjectCreationSourceType = "EMPTY" | "PROJECT" | "TEMPLATE";
  export type ProjectDurationDisplayFormat = 'inherit' | DurationDisplayFormat;
  export type ProjectNotificationEmailMode = typeof ProjectNotificationEmailMode[keyof typeof ProjectNotificationEmailMode];
  export type ProjectSchemaType =
      | "workflow"
      | "issueTypeScreen"
      | "fieldLayout"
      | "issueType"
      | "priority"
      | "resolution"
      | "permission"
      | "notification";
  export type ProjectTemplateSource = "SYSTEM" | "PLUGIN" | "CUSTOM";
  export type ProjectWorklogDateMode = 'inherit' | 'date_time' | 'date_only';
  export type QueryOperator = '=' | '!=' | '~' | '!~' | 'is' | 'not is' | '>' | '>=' | '<' | '<=';
  export type QuerySourceType = 'qs' | 'filter';
  export type SampleDataPhase =
      | "PREPARING"
      | "ISSUES"
      | "RELATIONS_AND_ACTIVITY"
      | "INDEXING"
      | "COMPLETED"
      | "CANCELLED"
      | "FAILED";
  export type SchemaCopyMode = "SHARE" | "COPY" | "DEFAULT";
  export type SprintState = typeof SprintState[keyof typeof SprintState];
  export type StatusCategoryKey = typeof StatusCategoryKey[keyof typeof StatusCategoryKey];
  export type WorkflowFunctionType = 'postfunction' | 'validator' | 'condition';

  type K = any;
  type T = any;
}
