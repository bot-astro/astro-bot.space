<template>
  <div
    class="flex items-center justify-end border-y border-r border-border bg-background p-3"
  >
    <div class="flex items-center gap-2">
      <AskAiButton
        class="px-3 py-1.5"
        :prompt="$t('ask_ai.prompt')"
        :label="$t('ask_ai.label')"
      />
      <CoreNavigationProfileDropdown as-button />
    </div>
  </div>
</template>
