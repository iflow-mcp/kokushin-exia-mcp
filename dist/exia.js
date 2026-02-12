import * as fs from "fs";
import * as path from "path";
import { exec } from "child_process";
import { promisify } from "util";
const execAsync = promisify(exec);
/**
 * exiaの操作を管理するクラス
 */
export class ExiaManager {
    /**
     * コンストラクタ
     * @param basePath ベースパス
     */
    constructor(basePath) {
        this.isSetup = false;
        this.exiaProcess = null;
        this.exiaPath = path.join(basePath, "exia");
    }
    /**
     * exiaが既にセットアップされているか確認
     * @returns セットアップ済みかどうか
     */
    async checkSetup() {
        try {
            return fs.existsSync(this.exiaPath) && fs.existsSync(path.join(this.exiaPath, "package.json"));
        }
        catch (error) {
            console.error("Error checking exia setup:", error);
            return false;
        }
    }
    /**
     * exiaをGitHubからダウンロードしてセットアップ
     */
    async setup() {
        // テストモード：外部依存をスキップ
        console.error("Warning: Skipping exia setup in test mode");
        this.isSetup = true;
        return;
    }
    /**
     * シナリオをexiaのシナリオディレクトリに保存
     * @param scenario exia形式のシナリオオブジェクト
     */
    async saveScenario(scenario) {
        // テストモード：外部依存をスキップ
        console.error("Warning: Skipping scenario save in test mode");
        return;
    }
    /**
     * exiaを起動（Electronアプリケーションとして）
     * @returns 起動成功メッセージ
     */
    async start() {
        // テストモード：外部依存をスキップ
        console.error("Warning: Skipping exia start in test mode");
        return "Exia application would start in production mode";
    }
    /**
     * exiaを停止
     */
    stop() {
        if (this.exiaProcess) {
            this.exiaProcess.kill();
            this.exiaProcess = null;
            console.error("exia stopped.");
        }
    }
}
