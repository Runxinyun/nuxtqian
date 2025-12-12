import { useRouter } from 'vue-router';
import { x as useLocalePath } from './server.mjs';

function useLocaleRouter() {
  const router = useRouter();
  const localePath = useLocalePath();
  function myPush(to, options = {}) {
    const { replace = false } = options;
    let resolvedPath;
    if (typeof to === "string") {
      if (to.includes("?")) {
        const [pathStr, queryStr] = to.split("?");
        const query = Object.fromEntries(new URLSearchParams(queryStr));
        resolvedPath = localePath({ path: pathStr, query });
      } else {
        resolvedPath = localePath(to);
      }
    } else {
      resolvedPath = localePath(to);
    }
    console.log("\u8DF3\u8F6C\u76EE\u6807:", to);
    console.log("\u56FD\u9645\u5316\u89E3\u6790\u540E:", resolvedPath);
    return replace ? router.replace(resolvedPath) : router.push(resolvedPath);
  }
  return {
    myPush,
    router,
    // 把常用的方法也透传出去
    back: router.back,
    forward: router.forward,
    go: router.go
  };
}

export { useLocaleRouter as u };
//# sourceMappingURL=usePush-CgyVZNpp.mjs.map
