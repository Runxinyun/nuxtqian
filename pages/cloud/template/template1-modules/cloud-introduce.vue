<template>
  <div class="products-page bg-gray-50">
    <!-- 顶部横幅 -->
    <section
      class="hero-section relative overflow-hidden bg-gradient-to-br from-gray-900 to-gray-800 text-white py-16 md:py-20"
    >
      <div
        class="hero-bg absolute inset-0 bg-no-repeat bg-left-center bg-[70%] opacity-80"
        style="background-image: url('https://cache.yisu.com/www/images/cloud-server-banner.png')"
      >
        <div class="bg-overlay absolute inset-0 bg-gradient-to-r from-gray-900/80 via-gray-900/60 to-gray-900/80"></div>
      </div>
      <div
        class="hero-content relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center gap-10 lg:gap-24"
      >
        <div class="hero-left flex-1 text-left md:text-left">
          <div class="hero-header mb-8">
            <div class="title-group mb-4">
              <span class="title-label inline-block text-sm font-medium uppercase tracking-wide text-white/70 mb-2">{{
                $t('cloudServerIntroTitleLabel')
              }}</span>
              <h1 class="hero-title text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-white">
                {{ $t('cloudServerIntroTitle') }}
              </h1>
            </div>
            <div class="hero-tags flex gap-3 mt-5">
              <span
                class="hero-tag px-4 py-1.5 bg-white/10 rounded-full text-sm font-medium text-white/90 backdrop-blur-md"
                >{{ $t('cloudServerIntroTag1') }}</span
              >
              <span
                class="hero-tag px-4 py-1.5 bg-white/10 rounded-full text-sm font-medium text-white/90 backdrop-blur-md"
                >{{ $t('cloudServerIntroTag2') }}</span
              >
              <span
                class="hero-tag px-4 py-1.5 bg-white/10 rounded-full text-sm font-medium text-white/90 backdrop-blur-md"
                >{{ $t('cloudServerIntroTag3') }}</span
              >
            </div>
          </div>
          <p class="hero-desc text-base sm:text-lg leading-relaxed mb-8 text-white/90 max-w-xl">
            {{ $t('cloudServerIntroDescription') }}
          </p>
          <div class="hero-features flex flex-col md:flex-row gap-6 mb-10">
            <div
              class="hero-feature flex items-center gap-2 px-5 py-2.5 bg-white/10 rounded-xl backdrop-blur-md transition-all duration-300 hover:bg-white/15 hover:-translate-y-0.5"
            >
              <img
                :src="cloudServerIntro.features[0].icon"
                :alt="$t('cloudServerIntroFeature1Alt')"
                :aria-label="$t('cloudServerIntroFeature1Alt')"
                class="feature-mini-icon w-5 h-5 brightness-0 invert"
              />
              <span class="text-sm text-white/90">{{ $t('cloudServerIntroFeature1Text') }}</span>
            </div>
            <div
              class="hero-feature flex items-center gap-2 px-5 py-2.5 bg-white/10 rounded-xl backdrop-blur-md transition-all duration-300 hover:bg-white/15 hover:-translate-y-0.5"
            >
              <img
                :src="cloudServerIntro.features[1].icon"
                :alt="$t('cloudServerIntroFeature2Alt')"
                :aria-label="$t('cloudServerIntroFeature2Alt')"
                class="feature-mini-icon w-5 h-5 brightness-0 invert"
              />
              <span class="text-sm text-white/90">{{ $t('cloudServerIntroFeature2Text') }}</span>
            </div>
            <div
              class="hero-feature flex items-center gap-2 px-5 py-2.5 bg-white/10 rounded-xl backdrop-blur-md transition-all duration-300 hover:bg-white/15 hover:-translate-y-0.5"
            >
              <img
                :src="cloudServerIntro.features[2].icon"
                :alt="$t('cloudServerIntroFeature3Alt')"
                :aria-label="$t('cloudServerIntroFeature3Alt')"
                class="feature-mini-icon w-5 h-5 brightness-0 invert"
              />
              <span class="text-sm text-white/90">{{ $t('cloudServerIntroFeature3Text') }}</span>
            </div>
          </div>
          <div class="hero-buttons flex flex-col sm:flex-row gap-4">
            <button
              class="primary-button flex items-center justify-center gap-2 px-8 py-4 bg-white text-blue-800 font-semibold rounded-xl shadow-md hover:bg-gray-100 hover:shadow-lg transition-all duration-300"
            >
              {{ $t('cloudServerIntroPrimaryButton') }}
              <span class="button-icon text-lg transition-transform duration-300 group-hover:translate-x-1">→</span>
            </button>
            <button
              class="outline-button flex items-center justify-center gap-2 px-8 py-4 bg-transparent text-white border-2 border-white/50 rounded-xl hover:border-white hover:bg-white/10 transition-all duration-300"
            >
              {{ $t('cloudServerIntroOutlineButton') }}
              <span class="button-icon text-lg transition-transform duration-300 group-hover:translate-y-1">↓</span>
            </button>
          </div>
        </div>
        <div class="hero-right relative w-full max-w-md aspect-[4/3] mx-auto">
          <div class="server-illustration relative w-full max-w-xs h-80 mx-auto flex items-center justify-center">
            <div class="data-center absolute top-1/5 right-1/5">
              <img
                :src="cloudServerIntro.dataCenterIcon"
                :alt="$t('cloudServerIntroFeature1Alt')"
                :aria-label="$t('cloudServerIntroFeature1Alt')"
                class="data-center-icon w-1/4 max-w-24 brightness-0 invert animate-[float_6s_ease-in-out_infinite]"
              />
            </div>
            <div
              class="pulse-ring absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 border-2 border-blue-500/50 rounded-full animate-[pulse_2s_ease-out_infinite]"
            ></div>
            <div class="cloud-computing absolute bottom-1/5 left-1/5">
              <img
                :src="cloudServerIntro.cloudIcon"
                :alt="$t('cloudServerIntroFeature2Alt')"
                :aria-label="$t('cloudServerIntroFeature2Alt')"
                class="cloud-icon w-1/4 max-w-24 brightness-0 invert animate-[float_7s_ease-in-out_infinite_reverse]"
              />
            </div>
            <div
              class="data-flow absolute inset-0 bg-gradient-to-br from-transparent via-blue-500/30 to-transparent animate-[dataFlow_2s_linear_infinite]"
            ></div>
          </div>
        </div>
      </div>
    </section>

    <!-- 特点优势 -->
    <section class="features-section relative py-16 md:py-20 bg-gradient-to-b from-white to-gray-50 overflow-hidden">
      <div
        class="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.05)_0%,transparent_50%)] pointer-events-none"
      ></div>
      <div
        class="features-grid max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
      >
        <div
          class="feature-card flex items-center gap-5 p-6 bg-white/90 backdrop-blur-md border border-white/20 rounded-xl shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-blue-500/50"
        >
          <img
            :src="features[0].icon"
            :alt="$t('cloudServerFeature1Alt')"
            :aria-label="$t('cloudServerFeature1Alt')"
            class="feature-icon w-16 h-16 drop-shadow-lg transition-all duration-400 transform hover:scale-110 hover:-translate-y-1 hover:rotate-3"
          />
          <div class="feature-content">
            <h3 class="text-lg font-semibold text-gray-900">{{ $t('cloudServerFeature1Title') }}</h3>
            <p class="text-sm text-gray-600 leading-relaxed">{{ $t('cloudServerFeature1Description') }}</p>
          </div>
        </div>
        <div
          class="feature-card flex items-center gap-5 p-6 bg-white/90 backdrop-blur-md border border-white/20 rounded-xl shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-blue-500/50"
        >
          <img
            :src="features[1].icon"
            :alt="$t('cloudServerFeature2Alt')"
            :aria-label="$t('cloudServerFeature2Alt')"
            class="feature-icon w-16 h-16 drop-shadow-lg transition-all duration-400 transform hover:scale-110 hover:-translate-y-1 hover:rotate-3"
          />
          <div class="feature-content">
            <h3 class="text-lg font-semibold text-gray-900">{{ $t('cloudServerFeature2Title') }}</h3>
            <p class="text-sm text-gray-600 leading-relaxed">{{ $t('cloudServerFeature2Description') }}</p>
          </div>
        </div>
        <div
          class="feature-card flex items-center gap-5 p-6 bg-white/90 backdrop-blur-md border border-white/20 rounded-xl shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-blue-500/50"
        >
          <img
            :src="features[2].icon"
            :alt="$t('cloudServerFeature3Alt')"
            :aria-label="$t('cloudServerFeature3Alt')"
            class="feature-icon w-16 h-16 drop-shadow-lg transition-all duration-400 transform hover:scale-110 hover:-translate-y-1 hover:rotate-3"
          />
          <div class="feature-content">
            <h3 class="text-lg font-semibold text-gray-900">{{ $t('cloudServerFeature3Title') }}</h3>
            <p class="text-sm text-gray-600 leading-relaxed">{{ $t('cloudServerFeature3Description') }}</p>
          </div>
        </div>
        <div
          class="feature-card flex items-center gap-5 p-6 bg-white/90 backdrop-blur-md border border-white/20 rounded-xl shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-blue-500/50"
        >
          <img
            :src="features[3].icon"
            :alt="$t('cloudServerFeature4Alt')"
            :aria-label="$t('cloudServerFeature4Alt')"
            class="feature-icon w-16 h-16 drop-shadow-lg transition-all duration-400 transform hover:scale-110 hover:-translate-y-1 hover:rotate-3"
          />
          <div class="feature-content">
            <h3 class="text-lg font-semibold text-gray-900">{{ $t('cloudServerFeature4Title') }}</h3>
            <p class="text-sm text-gray-600 leading-relaxed">{{ $t('cloudServerFeature4Description') }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 推荐套餐 -->
    <section class="plans-section relative py-20 bg-gradient-to-b from-white to-gray-50 overflow-hidden">
      <div
        class="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.05)_0%,transparent_50%)] pointer-events-none"
      ></div>
      <h2 class="section-title text-3xl sm:text-4xl font-bold text-center text-gray-900 mb-12">
        {{ $t('cloudServerPlansTitle') }}
      </h2>
      <div
        class="plans-grid max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        <div
          class="plan-card flex flex-col bg-white/90 backdrop-blur-md border border-white/20 rounded-xl p-8 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
        >
          <div class="plan-content flex flex-col flex-1">
            <div class="plan-header text-center mb-6 pb-6 border-b border-gray-200">
              <h3 class="text-2xl font-semibold text-gray-900 mb-3 h-9 flex items-center justify-center">
                {{ $t('cloudServerPlan1Title') }}
              </h3>
              <p class="text-sm text-gray-600 leading-relaxed min-h-11 flex items-center justify-center">
                {{ $t('cloudServerPlan1Description') }}
              </p>
              <div class="plan-price mt-5 py-4 bg-blue-500/5 rounded-xl h-20 flex flex-col items-center justify-center">
                <span class="amount text-4xl font-bold text-blue-500">{{ $t('cloudServerPlan1Price') }}</span>
                <span class="unit text-sm text-gray-600 ml-1">{{ $t('cloudServerPlan1Unit') }}</span>
              </div>
            </div>
            <div class="plan-specs flex flex-col justify-between flex-1 pt-6">
              <div class="spec-item flex items-center gap-3 py-3 h-12">
                <img
                  :src="plans.items[0].specs[0].icon"
                  :alt="$t('cloudServerPlan1Spec1Alt')"
                  :aria-label="$t('cloudServerPlan1Spec1Alt')"
                  class="spec-icon w-9 h-9 drop-shadow-md transition-transform duration-300 hover:scale-110 hover:rotate-2"
                />
                <span class="text-sm text-gray-700">{{ $t('cloudServerPlan1Spec1Text') }}</span>
              </div>
              <div class="spec-item flex items-center gap-3 py-3 h-12">
                <img
                  :src="plans.items[0].specs[1].icon"
                  :alt="$t('cloudServerPlan1Spec2Alt')"
                  :aria-label="$t('cloudServerPlan1Spec2Alt')"
                  class="spec-icon w-9 h-9 drop-shadow-md transition-transform duration-300 hover:scale-110 hover:rotate-2"
                />
                <span class="text-sm text-gray-700">{{ $t('cloudServerPlan1Spec2Text') }}</span>
              </div>
              <AFF
                :src="plans.items[0].specs[2].icon"
                :alt="$t('cloudServerPlan1Spec3Alt')"
                :aria-label="$t('cloudServerPlan1Spec3Alt')"
                class="spec-icon w-9 h-9 drop-shadow-md transition-transform duration-300 hover:scale-110 hover:rotate-2"
              />
              <span class="text-sm text-gray-700">{{ $t('cloudServerPlan1Spec3Text') }}</span>
            </div>
          </div>
          <button
            class="buy-button w-full h-12 mt-6 bg-blue-500 text-white font-semibold rounded-xl hover:bg-blue-600 hover:-translate-y-0.5 hover:shadow-lg transition-all duration-300"
          >
            {{ $t('cloudServerPlan1ButtonText') }}
          </button>
        </div>
        <div
          class="plan-card flex flex-col bg-white/90 backdrop-blur-md border border-white/20 rounded-xl p-8 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
        >
          <div class="plan-content flex flex-col flex-1">
            <div class="plan-header text-center mb-6 pb-6 border-b border-gray-200">
              <h3 class="text-2xl font-semibold text-gray-900 mb-3 h-9 flex items-center justify-center">
                {{ $t('cloudServerPlan2Title') }}
              </h3>
              <p class="text-sm text-gray-600 leading-relaxed min-h-11 flex items-center justify-center">
                {{ $t('cloudServerPlan2Description') }}
              </p>
              <div class="plan-price mt-5 py-4 bg-blue-500/5 rounded-xl h-20 flex flex-col items-center justify-center">
                <span class="amount text-4xl font-bold text-blue-500">{{ $t('cloudServerPlan2Price') }}</span>
                <span class="unit text-sm text-gray-600 ml-1">{{ $t('cloudServerPlan2Unit') }}</span>
              </div>
            </div>
            <div class="plan-specs flex flex-col justify-between flex-1 pt-6">
              <div class="spec-item flex items-center gap-3 py-3 h-12">
                <img
                  :src="plans.items[1].specs[0].icon"
                  :alt="$t('cloudServerPlan2Spec1Alt')"
                  :aria-label="$t('cloudServerPlan2Spec1Alt')"
                  class="spec-icon w-9 h-9 drop-shadow-md transition-transform duration-300 hover:scale-110 hover:rotate-2"
                />
                <span class="text-sm text-gray-700">{{ $t('cloudServerPlan2Spec1Text') }}</span>
              </div>
              <div class="spec-item flex items-center gap-3 py-3 h-12">
                <img
                  :src="plans.items[1].specs[1].icon"
                  :alt="$t('cloudServerPlan2Spec2Alt')"
                  :aria-label="$t('cloudServerPlan2Spec2Alt')"
                  class="spec-icon w-9 h-9 drop-shadow-md transition-transform duration-300 hover:scale-110 hover:rotate-2"
                />
                <span class="text-sm text-gray-700">{{ $t('cloudServerPlan2Spec2Text') }}</span>
              </div>
              <div class="spec-item flex items-center gap-3 py-3 h-12">
                <img
                  :src="plans.items[1].specs[2].icon"
                  :alt="$t('cloudServerPlan2Spec3Alt')"
                  :aria-label="$t('cloudServerPlan2Spec3Alt')"
                  class="spec-icon w-9 h-9 drop-shadow-md transition-transform duration-300 hover:scale-110 hover:rotate-2"
                />
                <span class="text-sm text-gray-700">{{ $t('cloudServerPlan2Spec3Text') }}</span>
              </div>
            </div>
          </div>
          <button
            class="buy-button w-full h-12 mt-6 bg-blue-500 text-white font-semibold rounded-xl hover:bg-blue-600 hover:-translate-y-0.5 hover:shadow-lg transition-all duration-300"
          >
            {{ $t('cloudServerPlan2ButtonText') }}
          </button>
        </div>
        <div
          class="plan-card flex flex-col bg-white/90 backdrop-blur-md border border-white/20 rounded-xl p-8 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
        >
          <div class="plan-content flex flex-col flex-1">
            <div class="plan-header text-center mb-6 pb-6 border-b border-gray-200">
              <h3 class="text-2xl font-semibold text-gray-900 mb-3 h-9 flex items-center justify-center">
                {{ $t('cloudServerPlan3Title') }}
              </h3>
              <p class="text-sm text-gray-600 leading-relaxed min-h-11 flex items-center justify-center">
                {{ $t('cloudServerPlan3Description') }}
              </p>
              <div class="plan-price mt-5 py-4 bg-blue-500/5 rounded-xl h-20 flex flex-col items-center justify-center">
                <span class="amount text-4xl font-bold text-blue-500">{{ $t('cloudServerPlan3Price') }}</span>
                <span class="unit text-sm text-gray-600 ml-1">{{ $t('cloudServerPlan3Unit') }}</span>
              </div>
            </div>
            <div class="plan-specs flex flex-col justify-between flex-1 pt-6">
              <div class="spec-item flex items-center gap-3 py-3 h-12">
                <img
                  :src="plans.items[2].specs[0].icon"
                  :alt="$t('cloudServerPlan3Spec1Alt')"
                  :aria-label="$t('cloudServerPlan3Spec1Alt')"
                  class="spec-icon w-9 h-9 drop-shadow-md transition-transform duration-300 hover:scale-110 hover:rotate-2"
                />
                <span class="text-sm text-gray-700">{{ $t('cloudServerPlan3Spec1Text') }}</span>
              </div>
              <div class="spec-item flex items-center gap-3 py-3 h-12">
                <img
                  :src="plans.items[2].specs[1].icon"
                  :alt="$t('cloudServerPlan3Spec2Alt')"
                  :aria-label="$t('cloudServerPlan3Spec2Alt')"
                  class="spec-icon w-9 h-9 drop-shadow-md transition-transform duration-300 hover:scale-110 hover:rotate-2"
                />
                <span class="text-sm text-gray-700">{{ $t('cloudServerPlan3Spec2Text') }}</span>
              </div>
              <div class="spec-item flex items-center gap-3 py-3 h-12">
                <img
                  :src="plans.items[2].specs[2].icon"
                  :alt="$t('cloudServerPlan3Spec3Alt')"
                  :aria-label="$t('cloudServerPlan3Spec3Alt')"
                  class="spec-icon w-9 h-9 drop-shadow-md transition-transform duration-300 hover:scale-110 hover:rotate-2"
                />
                <span class="text-sm text-gray-700">{{ $t('cloudServerPlan3Spec3Text') }}</span>
              </div>
            </div>
          </div>
          <button
            class="buy-button w-full h-12 mt-6 bg-blue-500 text-white font-semibold rounded-xl hover:bg-blue-600 hover:-translate-y-0.5 hover:shadow-lg transition-all duration-300"
          >
            {{ $t('cloudServerPlan3ButtonText') }}
          </button>
        </div>
        <div
          class="plan-card flex flex-col bg-white/90 backdrop-blur-md border border-white/20 rounded-xl p-8 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
        >
          <div class="plan-content flex flex-col flex-1">
            <div class="plan-header text-center mb-6 pb-6 border-b border-gray-200">
              <h3 class="text-2xl font-semibold text-gray-900 mb-3 h-9 flex items-center justify-center">
                {{ $t('cloudServerPlan4Title') }}
              </h3>
              <p class="text-sm text-gray-600 leading-relaxed min-h-11 flex items-center justify-center">
                {{ $t('cloudServerPlan4Description') }}
              </p>
              <div class="plan-price mt-5 py-4 bg-blue-500/5 rounded-xl h-20 flex flex-col items-center justify-center">
                <span class="amount text-4xl font-bold text-blue-500">{{ $t('cloudServerPlan4Price') }}</span>
                <span class="unit text-sm text-gray-600 ml-1">{{ $t('cloudServerPlan4Unit') }}</span>
              </div>
            </div>
            <div class="plan-specs flex flex-col justify-between flex-1 pt-6">
              <div class="spec-item flex items-center gap-3 py-3 h-12">
                <img
                  :src="plans.items[3].specs[0].icon"
                  :alt="$t('cloudServerPlan4Spec1Alt')"
                  :aria-label="$t('cloudServerPlan4Spec1Alt')"
                  class="spec-icon w-9 h-9 drop-shadow-md transition-transform duration-300 hover:scale-110 hover:rotate-2"
                />
                <span class="text-sm text-gray-700">{{ $t('cloudServerPlan4Spec1Text') }}</span>
              </div>
              <div class="spec-item flex items-center gap-3 py-3 h-12">
                <img
                  :src="plans.items[3].specs[1].icon"
                  :alt="$t('cloudServerPlan4Spec2Alt')"
                  :aria-label="$t('cloudServerPlan4Spec2Alt')"
                  class="spec-icon w-9 h-9 drop-shadow-md transition-transform duration-300 hover:scale-110 hover:rotate-2"
                />
                <span class="text-sm text-gray-700">{{ $t('cloudServerPlan4Spec2Text') }}</span>
              </div>
              <div class="spec-item flex items-center gap-3 py-3 h-12">
                <img
                  :src="plans.items[3].specs[2].icon"
                  :alt="$t('cloudServerPlan4Spec3Alt')"
                  :aria-label="$t('cloudServerPlan4Spec3Alt')"
                  class="spec-icon w-9 h-9 drop-shadow-md transition-transform duration-300 hover:scale-110 hover:rotate-2"
                />
                <span class="text-sm text-gray-700">{{ $t('cloudServerPlan4Spec3Text') }}</span>
              </div>
            </div>
          </div>
          <button
            class="buy-button w-full h-12 mt-6 bg-blue-500 text-white font-semibold rounded-xl hover:bg-blue-600 hover:-translate-y-0.5 hover:shadow-lg transition-all duration-300"
          >
            {{ $t('cloudServerPlan4ButtonText') }}
          </button>
        </div>
      </div>
    </section>

    <!-- 产品功能 -->
    <section class="functions-section relative py-20 bg-gradient-to-b from-white to-gray-50 overflow-hidden">
      <div
        class="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.05)_0%,transparent_50%)] pointer-events-none"
      ></div>
      <h2 class="section-title text-3xl sm:text-4xl font-bold text-center text-gray-900 mb-12">
        {{ $t('cloudServerFunctionsTitle') }}
      </h2>
      <div
        class="functions-grid max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        <div
          class="function-card flex flex-col items-center text-center bg-white/90 backdrop-blur-md border border-white/20 rounded-xl p-8 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-blue-500/50"
        >
          <img
            :src="functions.items[0].icon"
            :alt="$t('cloudServerFunction1Alt')"
            :aria-label="$t('cloudServerFunction1Alt')"
            class="function-icon w-20 h-20 mb-6 drop-shadow-lg transition-all duration-400 transform hover:scale-110 hover:-translate-y-1"
          />
          <div class="function-content">
            <h3 class="text-xl font-semibold text-gray-900 mb-4">{{ $t('cloudServerFunction1Title') }}</h3>
            <p class="text-sm text-gray-600 leading-relaxed">{{ $t('cloudServerFunction1Description') }}</p>
          </div>
        </div>
        <div
          class="function-card flex flex-col items-center text-center bg-white/90 backdrop-blur-md border border-white/20 rounded-xl p-8 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-blue-500/50"
        >
          <img
            :src="functions.items[1].icon"
            :alt="$t('cloudServerFunction2Alt')"
            :aria-label="$t('cloudServerFunction2Alt')"
            class="function-icon w-20 h-20 mb-6 drop-shadow-lg transition-all duration-400 transform hover:scale-110 hover:-translate-y-1"
          />
          <div class="function-content">
            <h3 class="text-xl font-semibold text-gray-900 mb-4">{{ $t('cloudServerFunction2Title') }}</h3>
            <p class="text-sm text-gray-600 leading-relaxed">{{ $t('cloudServerFunction2Description') }}</p>
          </div>
        </div>
        <div
          class="function-card flex flex-col items-center text-center bg-white/90 backdrop-blur-md border border-white/20 rounded-xl p-8 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-blue-500/50"
        >
          <img
            :src="functions.items[2].icon"
            :alt="$t('cloudServerFunction3Alt')"
            :aria-label="$t('cloudServerFunction3Alt')"
            class="function-icon w-20 h-20 mb-6 drop-shadow-lg transition-all duration-400 transform hover:scale-110 hover:-translate-y-1"
          />
          <div class="function-content">
            <h3 class="text-xl font-semibold text-gray-900 mb-4">{{ $t('cloudServerFunction3Title') }}</h3>
            <p class="text-sm text-gray-600 leading-relaxed">{{ $t('cloudServerFunction3Description') }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 服务保障 -->
    <section class="service-section relative py-20 bg-gradient-to-b from-white to-gray-50 overflow-hidden">
      <div
        class="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.05)_0%,transparent_50%)] pointer-events-none"
      ></div>
      <div
        class="service-grid max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
      >
        <div
          class="service-item flex items-center gap-5 p-6 bg-white/90 backdrop-blur-md border border-white/20 rounded-xl shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-blue-500/50"
        >
          <img
            :src="services[0].icon"
            :alt="$t('cloudServerService1Alt')"
            :aria-label="$t('cloudServerService1Alt')"
            class="service-icon w-16 h-16 drop-shadow-lg transition-all duration-400 transform hover:scale-110 hover:-translate-y-1 hover:rotate-3"
          />
          <div class="service-content">
            <h3 class="text-lg font-semibold text-gray-900 mb-2">{{ $t('cloudServerService1Title') }}</h3>
            <p class="text-sm text-gray-600 leading-relaxed">{{ $t('cloudServerService1Description') }}</p>
          </div>
        </div>
        <div
          class="service-item flex items-center gap-5 p-6 bg-white/90 backdrop-blur-md border border-white/20 rounded-xl shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-blue-500/50"
        >
          <img
            :src="services[1].icon"
            :alt="$t('cloudServerService2Alt')"
            :aria-label="$t('cloudServerService2Alt')"
            class="service-icon w-16 h-16 drop-shadow-lg transition-all duration-400 transform hover:scale-110 hover:-translate-y-1 hover:rotate-3"
          />
          <div class="service-content">
            <h3 class="text-lg font-semibold text-gray-900 mb-2">{{ $t('cloudServerService2Title') }}</h3>
            <p class="text-sm text-gray-600 leading-relaxed">{{ $t('cloudServerService2Description') }}</p>
          </div>
        </div>
        <div
          class="service-item flex items-center gap-5 p-6 bg-white/90 backdrop-blur-md border border-white/20 rounded-xl shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-blue-500/50"
        >
          <img
            :src="services[2].icon"
            :alt="$t('cloudServerService3Alt')"
            :aria-label="$t('cloudServerService3Alt')"
            class="service-icon w-16 h-16 drop-shadow-lg transition-all duration-400 transform hover:scale-110 hover:-translate-y-1 hover:rotate-3"
          />
          <div class="service-content">
            <h3 class="text-lg font-semibold text-gray-900 mb-2">{{ $t('cloudServerService3Title') }}</h3>
            <p class="text-sm text-gray-600 leading-relaxed">{{ $t('cloudServerService3Description') }}</p>
          </div>
        </div>
        <div
          class="service-item flex items-center gap-5 p-6 bg-white/90 backdrop-blur-md border border-white/20 rounded-xl shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-blue-500/50"
        >
          <img
            :src="services[3].icon"
            :alt="$t('cloudServerService4Alt')"
            :aria-label="$t('cloudServerService4Alt')"
            class="service-icon w-16 h-16 drop-shadow-lg transition-all duration-400 transform hover:scale-110 hover:-translate-y-1 hover:rotate-3"
          />
          <div class="service-content">
            <h3 class="text-lg font-semibold text-gray-900 mb-2">{{ $t('cloudServerService4Title') }}</h3>
            <p class="text-sm text-gray-600 leading-relaxed">{{ $t('cloudServerService4Description') }}</p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useI18n } from 'vue-i18n';

const { t } = useI18n();

// 静态数据，图标等保持不变
const cloudServerIntro = ref({
  features: [
    { icon: 'https://raw.githubusercontent.com/tandpfun/skill-icons/main/icons/Cloudflare-Dark.svg' },
    { icon: 'https://raw.githubusercontent.com/tandpfun/skill-icons/main/icons/Firebase-Dark.svg' },
    { icon: 'https://raw.githubusercontent.com/tandpfun/skill-icons/main/icons/Azure-Dark.svg' },
  ],
  dataCenterIcon: 'https://raw.githubusercontent.com/tandpfun/skill-icons/main/icons/Cloudflare-Dark.svg',
  cloudIcon: 'https://raw.githubusercontent.com/tandpfun/skill-icons/main/icons/Azure-Dark.svg',
});

const features = ref([
  { icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg' },
  { icon: 'https://raw.githubusercontent.com/tandpfun/skill-icons/main/icons/MySQL-Dark.svg' },
  { icon: 'https://raw.githubusercontent.com/tandpfun/skill-icons/main/icons/Docker.svg' },
  { icon: 'https://raw.githubusercontent.com/tandpfun/skill-icons/main/icons/Linux-Dark.svg' },
]);

const plans = ref({
  items: [
    {
      specs: [
        { icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg' },
        { icon: 'https://raw.githubusercontent.com/tandpfun/skill-icons/main/icons/Redis-Dark.svg' },
        { icon: 'https://raw.githubusercontent.com/tandpfun/skill-icons/main/icons/Nginx.svg' },
      ],
    },
    {
      specs: [
        { icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg' },
        { icon: 'https://raw.githubusercontent.com/tandpfun/skill-icons/main/icons/Redis-Dark.svg' },
        { icon: 'https://raw.githubusercontent.com/tandpfun/skill-icons/main/icons/Nginx.svg' },
      ],
    },
    {
      specs: [
        { icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg' },
        { icon: 'https://raw.githubusercontent.com/tandpfun/skill-icons/main/icons/Redis-Dark.svg' },
        { icon: 'https://raw.githubusercontent.com/tandpfun/skill-icons/main/icons/Nginx.svg' },
      ],
    },
    {
      specs: [
        { icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg' },
        { icon: 'https://raw.githubusercontent.com/tandpfun/skill-icons/main/icons/Redis-Dark.svg' },
        { icon: 'https://raw.githubusercontent.com/tandpfun/skill-icons/main/icons/Nginx.svg' },
      ],
    },
  ],
});

const functions = ref({
  items: [
    { icon: 'https://raw.githubusercontent.com/tandpfun/skill-icons/main/icons/MongoDB.svg' },
    { icon: 'https://raw.githubusercontent.com/tandpfun/skill-icons/main/icons/GCP-Dark.svg' },
    { icon: 'https://raw.githubusercontent.com/tandpfun/skill-icons/main/icons/DigitalOcean.svg' },
  ],
});

const services = ref([
  { icon: 'https://raw.githubusercontent.com/tandpfun/skill-icons/main/icons/Git.svg' },
  { icon: 'https://raw.githubusercontent.com/tandpfun/skill-icons/main/icons/Github-Dark.svg' },
  { icon: 'https://raw.githubusercontent.com/tandpfun/skill-icons/main/icons/Discord.svg' },
  { icon: 'https://raw.githubusercontent.com/tandpfun/skill-icons/main/icons/VSCode-Dark.svg' },
]);
</script>

<style scoped>
/* 自定义动画 */
@keyframes float {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-20px);
  }
}

@keyframes pulse {
  0% {
    transform: translate(-50%, -50%) scale(1);
    opacity: 1;
  }
  100% {
    transform: translate(-50%, -50%) scale(2);
    opacity: 0;
  }
}

@keyframes dataFlow {
  0% {
    transform: translateX(-100%) rotate(45deg);
  }
  100% {
    transform: translateX(100%) rotate(45deg);
  }
}

/* 响应式调整 */
@media (max-width: 1200px) {
  .plans-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  .functions-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  .service-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .plans-grid,
  .functions-grid,
  .service-grid,
  .features-grid {
    grid-template-columns: 1fr;
  }
  .plan-card,
  .function-card,
  .service-item,
  .feature-card {
    max-width: 400px;
    margin: 0 auto;
  }
  .hero-section {
    padding: 40px 0;
  }
  .hero-content {
    flex-direction: column;
    text-align: center;
  }
  .hero-left {
    text-align: center;
  }
  .hero-title {
    font-size: 32px;
  }
  .hero-features {
    flex-direction: column;
    align-items: center;
  }
  .hero-feature {
    width: 100%;
    max-width: 300px;
  }
  .hero-buttons {
    justify-content: center;
  }
  .server-illustration {
    max-width: 250px;
    height: 250px;
  }
  .data-center {
    top: 10%;
    right: 10%;
  }
  .cloud-computing {
    bottom: 10%;
    left: 10%;
  }
}

@media (max-width: 480px) {
  .hero-title {
    font-size: 28px;
  }
  .hero-desc {
    font-size: 14px;
  }
  .server-illustration {
    max-width: 250px;
  }
  .primary-button,
  .outline-button {
    padding: 12px 24px;
    font-size: 14px;
  }
}

@media (min-width: 1440px) {
  .hero-content {
    max-width: 1400px;
    gap: 100px;
  }
  .server-illustration {
    max-width: 600px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .data-center-icon,
  .cloud-icon,
  .pulse-ring,
  .data-flow {
    animation: none;
  }
}
</style>
