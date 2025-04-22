import { useRouter } from 'vue-router';
import { aI as useLocalePath } from './server.mjs';

function useLocaleRouter() {
  const router = useRouter();
  const localePath = useLocalePath();
  function myPush(to, options = {}) {
    const { replace = false } = options;
    if (typeof to === "string") {
      const localizedPath = localePath(to);
      console.log("\u539F\u59CB\u8DEF\u5F84:", to);
      console.log("\u56FD\u9645\u5316\u8DEF\u5F84:", localizedPath);
      return replace ? router.replace(localizedPath) : router.push(localizedPath);
    }
    const resolvedPath = localePath(to);
    console.log("\u539F\u59CB\u5BF9\u8C61:", to);
    console.log("\u56FD\u9645\u5316\u8DEF\u5F84:", resolvedPath);
    return replace ? router.replace(resolvedPath) : router.push(resolvedPath);
  }
  return {
    myPush,
    router,
    push: router.push,
    replace: router.replace,
    back: router.back,
    forward: router.forward,
    go: router.go,
    currentRoute: router.currentRoute
  };
}

export { useLocaleRouter as u };
//# sourceMappingURL=usePush-DCu1BBaX.mjs.map
