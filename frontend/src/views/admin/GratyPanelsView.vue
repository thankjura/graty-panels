<script setup lang="ts">
import { $i18n } from "@/utils/i18n.ts";
import { computed, onBeforeUnmount, onMounted, ref, useTemplateRef } from "vue";
import type { PanelDto, PanelSearchRequest, PanelValueDto } from "@/interfaces/panel.ts";
import { adminPanelService } from "@/service/adminPanelService.ts";
import PanelDialog from "@/components/dialog/PanelDialog.vue";
import type { ComponentExposed } from "vue-component-type-helpers";
import '@/assets/general.scss';
import DeletePanelDialog from "@/components/dialog/DeletePanelDialog.vue";
import {
  issueTypeService,
  type IssueTypeValueDto,
  projectService,
  type ProjectValueDto,
  MultiSelect,
  SearchInput,
  PagePaginator,
  LoadOverlayComponent,
  DropDownButton,
  type DropDownGroupOption,
} from "luna";

const SEARCH_DEBOUNCE_MS = 250;
const busy = ref(false);
const loaded = ref(false);
const failed = ref(false);
const query = ref<PanelSearchRequest>({ page: 1, limit: 20, term: "" });
const panels = ref<Array<PanelDto>>([]);
const total = ref(0);
const panelDialog = useTemplateRef<ComponentExposed<typeof PanelDialog>>('panelDialog');
const deletePanelDialog = useTemplateRef<ComponentExposed<typeof DeletePanelDialog>>('deletePanelDialog');
const projects = ref<Array<ProjectValueDto> | null>(null);
const issueTypes = ref<Array<IssueTypeValueDto> | null>(null);
const projectOptions = computed(() => projects.value ?? []);
const issueTypeOptions = computed(() => issueTypes.value ?? []);

let searchTimer: ReturnType<typeof setTimeout> | null = null;
let requestSeq = 0;

const clearSearchTimer = () => {
  if (searchTimer !== null) {
    clearTimeout(searchTimer);
    searchTimer = null;
  }
};

const hasActiveFilter = computed(() =>
  Boolean(query.value.term?.trim() || query.value.projectIds?.length || query.value.issueTypeIds?.length)
);

const projectsMap = computed(() => {
  const out: Record<number, ProjectValueDto> = {};
  if (projects.value) {
    projects.value.forEach((item) => {
      out[item.id] = item;
    });
  }

  return out;
});

const issueTypesMap = computed(() => {
  const out: Record<number, IssueTypeValueDto> = {};
  if (issueTypes.value) {
    issueTypes.value.forEach((item) => {
      out[item.id] = item;
    });
  }

  return out;
});

const search = (page?: number) => {
  clearSearchTimer();
  const nextPage = page ?? query.value.page;
  const seq = ++requestSeq;
  busy.value = true;
  failed.value = false;
  const payload: PanelSearchRequest = {
    ...query.value,
    term: query.value.term?.trim() || undefined,
    page: nextPage,
  };
  adminPanelService.search(payload).then((data) => {
    if (seq !== requestSeq) {
      return;
    }
    panels.value = data.data.results;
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
    projectIds: [],
    issueTypeIds: [],
  };

  search(1);
};

const showCreatePanelDialog = () => {
  panelDialog.value.create();
};

const showEditPanelDialog = (panel: PanelValueDto) => {
  panelDialog.value.edit(panel);
};

const showDeletePanelDialog = (panel: PanelValueDto) => {
  deletePanelDialog.value.show(panel);
};

const rowActions = (panel: PanelValueDto): Array<DropDownGroupOption> => [
  {
    id: 'main',
    options: [
      {
        id: 'edit',
        label: $i18n.t("Edit"),
        iconName: 'icon-pencil',
        cb: () => showEditPanelDialog(panel),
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
        cb: () => showDeletePanelDialog(panel),
      },
    ],
  },
];

onMounted(() => {
  projectService.getAll().then((data) => {
    projects.value = data.data;
  });
  issueTypeService.getAll().then((data) => {
    issueTypes.value = data.data;
  });

  search(1);
});

onBeforeUnmount(() => {
  clearSearchTimer();
});

</script>

<template>
  <div class="pad graty-page">
    <nav class="breadcrumbs header">
      <ol role="list">
        <li><span>{{ $i18n.t("Graty") }}</span></li>
        <li><span>{{ $i18n.t("Panels") }}</span></li>
      </ol>
      <div class="actions">
        <button type="button" class="primary" @click="showCreatePanelDialog">
          <span class="icon-plus" aria-hidden="true"></span>
          {{ $i18n.t("Create panel") }}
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
          <MultiSelect
            id="project"
            v-model="query.projectIds"
            :options="projectOptions"
            :show-icons="true"
            :placeholder="$i18n.t('Projects')"
            suggestions-min-width="280px"
            @update:model-value="searchNow"
          />
          <MultiSelect
            id="issue-type"
            v-model="query.issueTypeIds"
            :options="issueTypeOptions"
            :show-icons="true"
            :placeholder="$i18n.t('Issue types')"
            suggestions-min-width="280px"
            @update:model-value="searchNow"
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

        <div v-else-if="loaded && !busy && !failed && panels.length === 0" class="table-empty-state">
          <template v-if="hasActiveFilter">
            <div>{{ $i18n.t("Nothing found") }}</div>
            <button type="button" @click="resetSearch">{{ $i18n.t("Reset filter") }}</button>
          </template>
          <template v-else>
            <div>{{ $i18n.t("No panels yet") }}</div>
            <button type="button" class="primary" @click="showCreatePanelDialog">
              <span class="icon-plus" aria-hidden="true"></span>
              {{ $i18n.t("Create panel") }}
            </button>
          </template>
        </div>

        <table class="hover" v-else-if="projects && issueTypes && panels.length">
          <thead>
            <tr>
              <th>{{ $i18n.t("Name/Display name") }}</th>
              <th>{{ $i18n.t("Projects") }}</th>
              <th>{{ $i18n.t("Issue types") }}</th>
              <th class="fit">{{ $i18n.t("Actions") }}</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="panel in panels" :key="panel.id" :class="{ disabled: panel.disabled }">
              <td>
                {{ panel.name }}
                <div class="description">
                  <template v-if="panel.displayName">{{ panel.displayName }}</template>
                  <template v-else>{{ panel.name }}</template>
                </div>
              </td>
              <td>
                <ul class="item-list">
                  <template v-for="pid in panel.projectIds" :key="pid">
                    <li class="iconed" v-if="projectsMap[pid]">
                      <img alt="" :src="projectsMap[pid].iconUrl" :title="projectsMap[pid].name" />
                      {{ projectsMap[pid].key }}
                    </li>
                  </template>
                </ul>
              </td>
              <td>
                <ul class="item-list">
                  <template v-for="tid in panel.issueTypeIds" :key="tid">
                    <li class="iconed" v-if="issueTypesMap[tid]">
                      <img alt="" :src="issueTypesMap[tid].iconUrl" />
                      {{ issueTypesMap[tid].name }}
                      <template v-if="issueTypesMap[tid].subtask">{{ $i18n.t("(Subtask)") }}</template>
                    </li>
                  </template>
                </ul>
              </td>
              <td class="fit">
                <DropDownButton
                  :options="() => rowActions(panel)"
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

    <PanelDialog ref="panelDialog" @created="search(1)" @updated="search(1)" :projects="projectOptions" :issue-types="issueTypeOptions"></PanelDialog>
    <DeletePanelDialog ref="deletePanelDialog" @deleted="search(1)"></DeletePanelDialog>
  </div>
</template>
