<script setup lang="ts">
import { $i18n } from "@/utils/i18n.ts";
import { computed, onBeforeUnmount, onMounted, ref, useTemplateRef } from "vue";
import type { ComponentExposed } from "vue-component-type-helpers";
import '@/assets/general.scss';
import {
  DropDownButton,
  type DropDownGroupOption,
  LoadOverlayComponent,
  PagePaginator,
  SearchInput,
  type SearchQuery,
} from "luna";
import type { PanelRenderColumnDto, PanelRenderDto } from "@/interfaces/render.ts";
import DeletePanelRenderDialog from "@/components/dialog/DeletePanelRenderDialog.vue";
import PanelRenderDialog from "@/components/dialog/PanelRenderDialog.vue";
import { adminRenderService } from "@/service/adminRenderService.ts";

const SEARCH_DEBOUNCE_MS = 250;
const busy = ref(false);
const loaded = ref(false);
const failed = ref(false);
const query = ref<SearchQuery>({ page: 1, limit: 20, term: "" });
const renders = ref<Array<PanelRenderDto>>([]);
const total = ref(0);
const renderDialog = useTemplateRef<ComponentExposed<typeof PanelRenderDialog>>('renderDialog');
const deleteRenderDialog = useTemplateRef<ComponentExposed<typeof DeletePanelRenderDialog>>('deleteRenderDialog');

let searchTimer: ReturnType<typeof setTimeout> | null = null;
let requestSeq = 0;

const clearSearchTimer = () => {
  if (searchTimer !== null) {
    clearTimeout(searchTimer);
    searchTimer = null;
  }
};

const hasActiveFilter = computed(() => Boolean(query.value.term?.trim()));

const renderColumns = (render: PanelRenderDto): Array<PanelRenderColumnDto> => {
  if (render.columns && render.columns.length > 0) {
    return render.columns;
  }
  return (render.fields ?? []).map((f): PanelRenderColumnDto => ({
    fields: [f],
    title: null,
    hideHeader: false,
    align: 'left',
  }));
};

const formatColumnLabel = (col: PanelRenderColumnDto) => {
  return col.fields.map((f) => f.name).join(' + ');
};

const search = (page?: number) => {
  clearSearchTimer();
  const nextPage = page ?? query.value.page;
  const seq = ++requestSeq;
  busy.value = true;
  failed.value = false;
  const payload: SearchQuery = {
    ...query.value,
    term: query.value.term?.trim() || undefined,
    page: nextPage,
  };
  adminRenderService.search(payload).then((data) => {
    if (seq !== requestSeq) {
      return;
    }
    renders.value = data.data.results;
    total.value = data.data.total;
    query.value.page = data.data.page;
    query.value.limit = data.data.limit;
    loaded.value = true;
  }).catch(() => {
    if (seq !== requestSeq) {
      return;
    }
    failed.value = true;
    loaded.value = true;
  }).finally(() => {
    if (seq === requestSeq) {
      busy.value = false;
    }
  });
};

const onTermUpdate = () => {
  clearSearchTimer();
  searchTimer = setTimeout(() => {
    search(1);
  }, SEARCH_DEBOUNCE_MS);
};

const searchNow = () => {
  search(1);
};

const resetSearch = () => {
  query.value = {
    page: 1,
    limit: 20,
    term: "",
  };

  search(1);
};

const showCreateRenderDialog = () => {
  renderDialog.value.create();
};

const showEditRenderDialog = (render: PanelRenderDto) => {
  renderDialog.value.edit(render);
};

const showDeleteRenderDialog = (render: PanelRenderDto) => {
  deleteRenderDialog.value.show(render);
};

const rowActions = (render: PanelRenderDto): Array<DropDownGroupOption> => [
  {
    id: 'main',
    options: [
      {
        id: 'edit',
        label: $i18n.t("Edit"),
        iconName: 'icon-pencil',
        cb: () => showEditRenderDialog(render),
      },
    ],
  },
  {
    id: 'danger',
    options: [
      {
        id: 'delete',
        label: $i18n.t("Delete"),
        iconName: 'icon-trash',
        className: 'dangerous',
        cb: () => showDeleteRenderDialog(render),
      },
    ],
  },
];

onMounted(() => {
  search(1);
});

onBeforeUnmount(() => {
  clearSearchTimer();
});

</script>

<template>
  <div class="pad graty-page graty-renders-page">
    <nav class="breadcrumbs header">
      <ol role="list">
        <li><span>{{ $i18n.t("Graty") }}</span></li>
        <li><span>{{ $i18n.t("Panel renders") }}</span></li>
      </ol>
      <div class="actions">
        <button type="button" class="primary" @click="showCreateRenderDialog()">
          <span class="icon-plus" aria-hidden="true"></span>
          {{ $i18n.t("Create panel render") }}
        </button>
      </div>
    </nav>

    <div class="table-result panel">
      <div class="table-toolbar">
        <div class="table-toolbar-filters">
          <SearchInput
            id="term"
            v-model="query.term"
            :placeholder="$i18n.t('Search by name...')"
            @update:model-value="onTermUpdate"
            @clear="searchNow"
            @submit="searchNow"
          />
          <button
            v-if="hasActiveFilter"
            type="button"
            class="button-link"
            @click="resetSearch"
          >
            {{ $i18n.t("Reset filter") }}
          </button>
        </div>
        <div class="table-toolbar-meta">
          <span v-if="loaded" class="table-toolbar-count muted">
            {{ $i18n.t("Total") }}: {{ total }}
          </span>
          <PagePaginator
            v-if="total > query.limit"
            :page="query.page"
            :limit="query.limit"
            :total="total"
            :busy="busy"
            :compact="true"
            @set-page="search"
          />
        </div>
      </div>

      <div class="table-body-wrap">
        <LoadOverlayComponent v-if="busy" :absolute="true" :dim="true" />

        <div v-if="failed && !busy" class="table-empty-state">
          <div>{{ $i18n.t("Failed load data") }}</div>
          <button type="button" @click="search()">{{ $i18n.t("Retry") }}</button>
        </div>

        <div v-else-if="loaded && !busy && !failed && renders.length === 0" class="table-empty-state">
          <template v-if="hasActiveFilter">
            <div>{{ $i18n.t("Nothing found") }}</div>
            <button type="button" @click="resetSearch">{{ $i18n.t("Reset filter") }}</button>
          </template>
          <template v-else>
            <div>{{ $i18n.t("No panel renders found") }}</div>
            <button type="button" class="primary" @click="showCreateRenderDialog()">
              <span class="icon-plus" aria-hidden="true"></span>
              {{ $i18n.t("Create panel render") }}
            </button>
          </template>
        </div>

        <table class="hover" v-else-if="renders.length">
          <thead>
            <tr>
              <th>{{ $i18n.t("Name/Description") }}</th>
              <th>{{ $i18n.t("Columns") }}</th>
              <th class="fit nowrap">{{ $i18n.t("Limit") }}</th>
              <th class="fit nowrap">{{ $i18n.t("Actions menu") }}</th>
              <th class="fit">{{ $i18n.t("Actions") }}</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="render in renders" :key="render.id">
              <td>
                {{ render.name }}
                <div class="description" v-if="render.description">
                  {{ render.description }}
                </div>
              </td>
              <td>
                <div class="render-fields-tags" v-if="renderColumns(render).length">
                  <span
                    class="render-field-tag"
                    :class="{ 'render-field-tag-combined': col.fields.length > 1 }"
                    v-for="(col, idx) in renderColumns(render)"
                    :key="idx"
                    :title="col.hideHeader ? $i18n.t('No header') : (col.title || undefined)"
                  >
                    {{ formatColumnLabel(col) }}
                    <span
                      v-if="render.showHeader !== false && col.hideHeader"
                      class="icon-eye-off render-col-hidden-icon"
                      aria-hidden="true"
                    ></span>
                  </span>
                </div>
                <span class="muted" v-else>—</span>
                <div class="description" v-if="render.showHeader === false">
                  {{ $i18n.t("Table header hidden") }}
                </div>
              </td>
              <td class="fit nowrap">{{ render.limit }}</td>
              <td class="fit nowrap">
                <span v-if="render.showActions" class="render-actions-enabled">
                  <span class="icon-check" aria-hidden="true"></span>
                  {{ $i18n.t("Yes") }}
                </span>
                <span v-else class="muted">{{ $i18n.t("No") }}</span>
              </td>
              <td class="fit">
                <DropDownButton
                  :options="() => rowActions(render)"
                  :toggle-icon="false"
                  :cache-options="false"
                  unwrap-single="icon"
                  class="button-icon button-transparent icon-ellipsis"
                  :offset="{ x: 0, y: 3 }"
                  :title="$i18n.t('Actions')"
                />
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div v-if="total > query.limit" class="table-footer">
        <PagePaginator
          :page="query.page"
          :limit="query.limit"
          :total="total"
          :busy="busy"
          @set-page="search"
        />
      </div>
    </div>

    <PanelRenderDialog ref="renderDialog" @created="search(1)" @updated="search(1)"></PanelRenderDialog>
    <DeletePanelRenderDialog ref="deleteRenderDialog" @deleted="search(1)"></DeletePanelRenderDialog>
  </div>
</template>

<style lang="scss">
.graty-renders-page {
  .render-fields-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
  }

  .render-field-tag {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    padding: 1px 7px;
    border-radius: 3px;
    border: 1px solid var(--border-color);
    background: var(--surface-alt-background);
    font-size: 90%;
    white-space: nowrap;

    &.render-field-tag-combined {
      border-color: var(--accent-background);
    }
  }

  .render-col-hidden-icon {
    font-size: 80%;
    color: var(--muted-text-color);
  }

  .render-actions-enabled {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    color: var(--success-color);
  }
}
</style>
