import { defineEventHandler } from 'h3';
import { exec } from 'child_process';
import { writeFile } from 'fs/promises';
import path from 'path';
import fsExtra from 'fs-extra';
import AdmZip from 'adm-zip';

export default defineEventHandler(async () => {
  const zipUrl = 'https://admin.reckonkvm.com/output.zip';

  // ✅ 自动定位 Nuxt 项目根目录（从 .output/server 向上两层）
  const projectRoot = path.resolve(process.cwd(), '../../');

  // ✅ 构建关键路径
  const tempZipPath = path.join(projectRoot, 'update-temp.zip');
  const tempExtractDir = path.join(projectRoot, '.temp');
  const deployDir = path.join(projectRoot, '.output');

  try {
    console.log('✅ 当前运行目录:', process.cwd());
    console.log('✅ 项目根目录:', projectRoot);

    // Step 1: 下载 zip 包
    const res = await fetch(zipUrl);
    if (!res.ok) throw new Error(`下载失败：${res.status} ${res.statusText}`);
    const buffer = Buffer.from(await res.arrayBuffer());
    await writeFile(tempZipPath, buffer);
    console.log('✅ 下载完成，写入文件成功');

    // Step 2: 解压 zip 包到临时目录
    await fsExtra.remove(tempExtractDir);
    const zip = new AdmZip(tempZipPath);
    zip.extractAllTo(tempExtractDir, true);
    console.log('✅ 解压完成');

    // Step 3: 查找 .output 目录（临时解压目录中）
    const extractedOutputDir = path.join(tempExtractDir, '.output');
    const exists = await fsExtra.pathExists(extractedOutputDir);
    if (!exists) throw new Error('❌ 压缩包中未找到 .output 目录，请检查结构');

    // Step 4: 切换当前运行目录，防止后续删除 `.output` 报错
    console.log('✅ 切换当前运行目录到项目根目录:', projectRoot);
    process.chdir(projectRoot);

    // Step 5: 备份旧的部署目录（可选）
    const backupDir = path.join(projectRoot, `.output_backup_${Date.now()}`);
    if (await fsExtra.pathExists(deployDir)) {
      await fsExtra.copy(deployDir, backupDir);
      console.log(`✅ 原始 .output 目录已备份到: ${backupDir}`);
    }

    // Step 6: 替换部署目录
    await fsExtra.remove(deployDir);
    await fsExtra.copy(extractedOutputDir, deployDir);
    console.log('✅ 部署目录替换完成:', deployDir);

    // Step 7: 重启 Nuxt SSR 应用（PM2）
    exec('pm2 restart nuxt-app', (err, stdout, stderr) => {
      if (err) {
        console.error('❌ PM2 重启失败:', stderr);
      } else {
        console.log('✅ PM2 重启成功:', stdout);
      }
    });

    // Step 8: 清理临时文件
    await fsExtra.remove(tempZipPath);
    await fsExtra.remove(tempExtractDir);
    console.log('✅ 临时文件清理完成');

    return {
      code: 0,
      message: '✅ 更新成功，服务正在重启',
    };
  } catch (error: any) {
    console.error('❌ 更新失败:', error);
    return {
      code: 1,
      message: '更新失败',
      error: error.message,
    };
  }
});
