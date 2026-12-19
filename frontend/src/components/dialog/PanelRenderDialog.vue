<script setup lang="ts">
import {
  $notify,
  BaseDialog,
  ButtonBusy,
  IssueColumnsEditor,
  issueColumnsUtils,
  type Errors,
  type IssueColumnConfig,
} from "luna";
import { nextTick, ref, useTemplateRef } from "vue";
import type { ComponentExposed } from "vue-component-type-helpers";
import { $i18n } from "@/utils/i18n.ts";
import type {
  PanelFieldDto,
  PanelRenderColumnDto,
  PanelRenderDto,
  PanelRenderRequest,
  PanelRenderValueDto,
} from "@/interfaces/render.ts";
import { adminRenderService } from "@/service/adminRenderService.ts";

const emits = defineEmits({
  created: (_render: PanelRenderDto) => true,
  updated: (_render: PanelRenderDto) => true,
});

const busy = ref(false);
const renderId = ref<number | null>(null);
const name = ref('');
const description = ref('');
const limit = ref(10);
const showActions = ref(false);
const showHeader = ref(true);
const columns = ref<Array<IssueColumnConfig>>([]);
const loadedRenderFields = ref<Array<PanelFieldDto>>([]);

const dialog = useTemplateRef<ComponentExposed<typeof BaseDialog>>('dialog');
const nameInput = useTemplateRef<HTMLInputElement>('nameInput');
const errors = ref<Errors>({});

const focusName = () => {
  nextTick(() => {
    nameInput.value?.focus();
  });
};

const hide = () => {
  dialog.value?.hide();
};

const create = () => {
  renderId.value = null;
  errors.value = {};
  loadedRenderFields.value = [];
  name.value = '';
  description.value = '';
  limit.value = 10;
  showActions.value = false;
  showHeader.value = true;
  columns.value = issueColumnsUtils.DEFAULT_ISSUE_COLUMNS.map((c) => ({
    ...c,
    fields: [...c.fields],
  }));
  dialog.value?.show();
  focusName();
};

const columnsFromDto = (dto: PanelRenderDto): Array<IssueColumnConfig> => {
  if (dto.columns && dto.columns.length > 0) {
    return dto.columns.map((c: PanelRenderColumnDto): IssueColumnConfig => ({
      fields: c.fields.map((f) => f.id),
      title: c.title ?? null,
      hideHeader: !!c.hideHeader,
      align: c.align ?? 'left',
    }));
  }
  return (dto.fields ?? []).map((f): IssueColumnConfig => ({
    fields: [f.id],
    title: null,
    hideHeader: false,
    align: 'left',
  }));
};

const edit = (renderValue: PanelRenderValueDto) => {
  busy.value = true;
  renderId.value = renderValue.id;
  errors.value = {};
  loadedRenderFields.value = [];
  name.value = renderValue.name ?? '';
  description.value = renderValue.description ?? '';
  limit.value = 10;
  showActions.value = false;
  showHeader.value = true;
  columns.value = [];
  dialog.value?.show();
  adminRenderService.getById(renderValue.id).then((data) => {
    loadedRenderFields.value = data.data.fields ?? [];
    name.value = data.data.name ?? '';
    description.value = data.data.description ?? '';
    limit.value = data.data.limit ?? 10;
    showActions.value = !!data.data.showActions;
    showHeader.value = data.data.showHeader !== false;
    columns.value = columnsFromDto(data.data);
    focusName();
  }).catch(() => {
    $notify.error($i18n.t("Failed load render"));
  }).finally(() => {
    busy.value = false;
  });
};

const onPresetApplied = (preset: 'default' | 'links') => {
  showActions.value = preset === 'links';
};

const submit = () => {
  if (busy.value) {
    return;
  }
  busy.value = true;
  errors.value = {};

  const colRequests = columns.value
    .filter((c) => c.fields.length > 0)
    .map((c) => ({
      fields: [...c.fields],
      title: c.title?.trim() || null,
      hideHeader: !!c.hideHeader,
      align: c.align ?? 'left',
    }));

  const payload: PanelRenderRequest = {
    name: name.value,
    description: description.value,
    columns: colRequests,
    limit: Number(limit.value),
    showActions: !!showActions.value,
    showHeader: !!showHeader.value,
  };

  if (renderId.value) {
    adminRenderService.update(renderId.value, payload).then((data) => {
      emits('updated', data.data);
      $notify.ok($i18n.t("Render saved"));
      hide();
    }).catch((e) => {
      errors.value = e.data?.errors ?? {};
      $notify.error($i18n.t("Failed to update render"), e.data?.reason);
    }).finally(() => {
      busy.value = false;
    });
  } else {
    adminRenderService.create(payload).then((data) => {
      emits('created', data.data);
      $notify.ok($i18n.t("Render created"));
      hide();
    }).catch((e) => {
      errors.value = e.data?.errors ?? {};
      $notify.error($i18n.t("Failed to create render"), e.data?.reason);
    }).finally(() => {
      busy.value = false;
    });
  }
};

defineExpose({
  create,
  edit,
});
</script>

<template>
  <BaseDialog ref="dialog" :busy="busy" class="large graty-render-dialog">
    <template v-slot:header>
      <template v-if="renderId">{{ $i18n.t("Edit panel render") }}</template>
      <template v-else>{{ $i18n.t("Create panel render") }}</template>
    </template>
    <template v-slot:default>
      <form class="ui pad" @submit.prevent="submit()">
        <div class="field-group">
          <label for="render-name">{{ $i18n.t("Name") }}</label>
          <input id="render-name" ref="nameInput" class="full-width" type="text" v-model="name">
          <div class="error" v-if="errors['name']">{{ errors['name'] }}</div>
        </div>

        <div class="field-group">
          <label for="render-description">{{ $i18n.t("Description") }}</label>
          <textarea id="render-description" class="full-width" rows="2" v-model="description"></textarea>
          <div class="error" v-if="errors['description']">{{ errors['description'] }}</div>
        </div>

        <IssueColumnsEditor
          v-model="columns"
          v-model:show-header="showHeader"
          :fallback-fields="loadedRenderFields"
          :show-header-toggle="false"
          :preview-show-actions="showActions"
          :error="errors['fields']"
          @preset-applied="onPresetApplied"
        >
          <template #options>
            <div class="render-options-row">
              <div class="field-group render-limit-group">
                <label for="render-limit">{{ $i18n.t("Limit") }}</label>
                <input id="render-limit" type="number" min="1" step="1" v-model.number="limit">
                <div class="description">{{ $i18n.t("Issues per page") }}</div>
                <div class="error" v-if="errors['limit']">{{ errors['limit'] }}</div>
              </div>

              <div class="field-group render-toggles-group">
                <div class="label">{{ $i18n.t("Display options") }}</div>
                <fieldset class="checkbox-group">
                  <div class="checkbox-item">
                    <label for="render-show-header">
                      <input id="render-show-header" type="checkbox" v-model="showHeader">
                      {{ $i18n.t("Show table header") }}
                    </label>
                  </div>
                  <div class="checkbox-item">
                    <label for="render-show-actions">
                      <input id="render-show-actions" type="checkbox" v-model="showActions">
                      {{ $i18n.t("Show actions") }}
                    </label>
                  </div>
                </fieldset>
                <div class="description">{{ $i18n.t("Show actions adds a dropdown menu with issue actions to each row") }}</div>
              </div>
            </div>
          </template>
        </IssueColumnsEditor>
      </form>
    </template>
    <template v-slot:footer>
      <div>
        <button type="button" @click="hide()" :disabled="busy">{{ $i18n.t("Cancel") }}</button>
        <ButtonBusy type="button" class="primary" @click="submit()" :busy="busy" :disabled="busy">
          <template v-if="renderId">{{ $i18n.t("Save") }}</template>
          <template v-else>{{ $i18n.t("Create") }}</template>
        </ButtonBusy>
      </div>
    </template>
  </BaseDialog>
</template>

<style lang="scss">
.graty-render-dialog {
  .render-options-row {
    display: flex;
    flex-wrap: wrap;
    gap: 28px;
    align-items: flex-start;

    .render-limit-group {
      width: 160px;
      flex: 0 0 160px;

      input[type="number"] {
        min-width: 0;
        width: 100%;
        box-sizing: border-box;
      }
    }

    .render-toggles-group {
      flex: 1 1 280px;
      min-width: 0;

      .checkbox-group {
        display: flex;
        flex-wrap: wrap;
        gap: 8px 20px;
      }
    }
  }
}
</style>
