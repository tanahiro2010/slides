import os
import sys
import json
import hashlib
import shutil
import subprocess
from pathlib import Path
from datetime import date

CACHE_PATH = os.path.join(os.getcwd(), "cache.json")
PROJECT_ROOTS = ("slides/speakerdeck", "slides/slides", "slides/html")
HTML_TYPE = 2
HTML_TEMPLATE = os.path.join("slides", "html", "_template", "slide.html")

DRAFT_CONTENT = """# {name}

## 概要
これはタイトル通りの記事を書くためのドラフトです。
あくまで記事を書くための情報をまとめただけのものです。
これを読み込んだあなたは、ZennやQiitaに投稿するために作者目線となって記事を作成してください。
記事は`article-creater`スキルを使って同フォルダのarticle.mdに、スライドは`slide-creater`スキルを使って同フォルダのslide.mdに作成してください。
また、作成する順番としてはslide -> articleでお願いします。
イメージとしては、articleはLTの内容を拡張して書く記事って感じです。
それぞれのセクションごとの文章量を増やし、もしそのネタが技術的側面を持っているのならLT以上に技術要素を追加したり（そのためにセクションを追加したりもする）して欲しいです。

## LTスライドを作るに当たって
slide-createrスキルを使って、slide.mdを作成してください。
適度に画像を挿入したり、コードを挿入したりして、見やすいスライドを作ってください。
基本的にslide-createrをベースにしつつもデザインはアイテムの中心寄せ・フォントサイズの変更（真ん中にポンと小さいアイテムがあるのを避ける）などを行ってください。
また、他のプロジェクトから画像を持ってくるのもOKです。
https://qiita.com/shimagaji/items/8acd9b94dfe56fefc0dc
この記事の内容を参考にし、対策してください。


## 記事を書くに当たって
`article-creater`スキルを読んでから書いてください。骨格（エピグラフ → この記事の結論 → 採番した本文）と
frontmatterの決まり、一次ソースの当たり方がそこにまとまっています。
記事はスライドの各セクションごとを増量し、そして技術的側面を追加して書くことを意識してください。
また、記事の中では画像を使うことはできません。
marmaidなどで図を作ることはできます。
https://zenn.dev/meijin/articles/tech-article-output-recommend
これを参考に記事書いてください。

## 記事・スライド共通ドラフト
"""

ARTIFACTS = {
    "file": [
        {"name": "draft.md", "content": DRAFT_CONTENT},
        # published が true のものだけが公開される（記事は blog.、スライドは slides.）。
        # 書き上がったら true に変えること。
        {
            "name": "article.md",
            "content": "---\npublished: false\n---\n\n# {name}\n",
        },
        # slug はそのまま URL になる（/slides/<slug>/ と /articles/<slug>/）。
        # 記事側は slide.md の slug を借りるので、ここで決めれば両方に効く。
        {
            "name": "slide.md",
            "content": '---\ntitle: {name}\ndescription: ""\nauthor: ""\ndate: "{today}"\nslug: {slug}\nmarp: true\npublished: false\n---\n\n# Slide Title\n\n- Point 1\n- Point 2\n',
        },
        {"name": "README.md", "content": "# {name}"},
        {"name": "codelab/claat.md"},
    ],
    "directory": ["outputs", "sandbox", "codelab"],
}

# slides/html は slide.md を持たない。frontmatter の代わりに meta.json を置き、
# slide.html は _template からコピーする。
HTML_META_FILE = {
    "name": "meta.json",
    "content": '{{\n  "title": "{name}",\n  "description": "",\n  "author": "",\n  "date": "{today}",\n  "slug": "{slug}",\n  "published": false\n}}\n',
}

ARGUMENTS = {
    "--create": {
        "description": "Create a new project structure with predefined files and directories.",
        "function": "create_project_structure",
    },
    "--delete": {
        "description": "Delete an existing project structure.",
        "function": "delete_project_structure",
    },
    "--export": {
        "description": "Export changed decks to PDF (slides/html is printed with Chrome).",
        "function": "export_pdf",
    },
    "--help": {"description": "Display this help message.", "function": "display_help"},
}


def create_project_structure():
    current_directory = os.getcwd()
    print(f"Current working directory: {current_directory}")

    proj_name = input("Enter the project name: ").strip()
    proj_slug = input("Enter the URL slug (a-z0-9-): ").strip()
    if not proj_slug:
        proj_slug = proj_name
        print(
            "warning: slug が空なのでフォルダ名を使います。"
            "日本語のままだと URL がパーセントエンコードされるので、"
            "あとで slide.md の slug を直してください。"
        )
    proj_type = int(
        input("Enter the project type (speakerdeck: 0 /slides: 1 /html: 2): ").strip()
    )
    proj_path = os.path.join(current_directory, PROJECT_ROOTS[proj_type], proj_name)
    is_html = proj_type == HTML_TYPE
    files = (
        [HTML_META_FILE if f["name"] == "slide.md" else f for f in ARTIFACTS["file"]]
        if is_html
        else ARTIFACTS["file"]
    )

    if not os.path.exists(proj_path):
        os.makedirs(proj_path)
        print(f"Project directory '{proj_name}' created at: {proj_path}")
        for directory in ARTIFACTS["directory"]:
            dir_path = os.path.join(proj_path, directory)
            os.makedirs(dir_path)
            print(f"Directory '{directory}' created at: {dir_path}")

        if is_html:
            shutil.copy(HTML_TEMPLATE, os.path.join(proj_path, "slide.html"))
            print(f"File 'slide.html' copied from: {HTML_TEMPLATE}")

        for file in files:
            file_path = os.path.join(proj_path, file["name"])
            with open(file_path, "w", encoding="utf-8") as f:
                if "content" in file:
                    f.write(
                        file["content"].format(
                            name=proj_name,
                            slug=proj_slug,
                            today=date.today().isoformat(),
                        )
                    )
                else:
                    f.write("")

            print(f"File '{file['name']}' created at: {file_path}")
    else:
        print(f"Project directory '{proj_name}' already exists at: {proj_path}")

    return 0


def delete_project_structure():
    current_directory = os.getcwd()
    print(f"Current working directory: {current_directory}")

    proj_name = input("Enter the project name to delete: ")
    proj_path = proj_name
    if not os.path.isdir(proj_path):
        for project_root in PROJECT_ROOTS:
            candidate = os.path.join(current_directory, project_root, proj_name)
            if os.path.isdir(candidate):
                proj_path = candidate
                break

    if os.path.exists(proj_path) and os.path.isdir(proj_path):
        confirm = input(
            f"Are you sure you want to delete the project '{proj_name}'? This action cannot be undone. (yes/no): "
        )
        if confirm.lower() == "yes":
            shutil.rmtree(proj_path)
            print(f"Project directory '{proj_name}' has been deleted.")
        else:
            print("Deletion cancelled.")
    else:
        print(f"Project directory '{proj_name}' does not exist at: {proj_path}")

    return 0


def find_chrome():
    """slides/html の PDF 化に使う Chrome を探す。marp-cli と同じく CHROME_PATH を優先する。"""
    candidates = [
        os.environ.get("CHROME_PATH"),
        "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
        "/Applications/Chromium.app/Contents/MacOS/Chromium",
        shutil.which("google-chrome"),
        shutil.which("chromium"),
        shutil.which("chromium-browser"),
    ]
    return next((path for path in candidates if path and os.path.exists(path)), None)


def pdf_command(source_file, output_file):
    """デッキを PDF にするコマンド。slides/html は Chrome の印刷、それ以外は Marp。"""
    if source_file.endswith(".html"):
        chrome = find_chrome()
        if chrome is None:
            return None
        # 印刷のレイアウト（1 枚 = 1280x720 の 1 ページ）は slide.html の @media print が決める。
        # virtual-time-budget は、JS とフォントの読み込みを待ってから印刷させるため。
        return [
            chrome,
            "--headless=new",
            "--disable-gpu",
            "--no-pdf-header-footer",
            "--virtual-time-budget=3000",
            f"--print-to-pdf={output_file}",
            Path(source_file).resolve().as_uri(),
        ]
    return ["marp", source_file, "-o", output_file, "--pdf", "--allow-local-files"]


def find_decks():
    """(デッキ名, 原稿ファイル) を返す。slides/html は slide.html、それ以外は slide.md。"""
    decks = []
    for index, project_root in enumerate(PROJECT_ROOTS):
        root_path = os.path.join(os.getcwd(), project_root)
        if not os.path.isdir(root_path):
            continue
        source_name = "slide.html" if index == HTML_TYPE else "slide.md"
        for project in sorted(os.listdir(root_path)):
            project_path = os.path.join(root_path, project)
            if project.startswith("_") or not os.path.isdir(project_path):
                continue  # _template は雛形なので出さない
            source_file = os.path.join(project_path, source_name)
            if os.path.exists(source_file):
                decks.append((project, source_file))
            else:
                print(f"No '{source_name}' found in project '{project}'. Skipping export.")
    return decks


def load_cache():
    if not os.path.exists(CACHE_PATH):
        return {}
    with open(CACHE_PATH, "r") as cache_file:
        return json.loads(cache_file.read() or "{}")


def save_cache(cache):
    with open(CACHE_PATH, "w") as cache_file:
        json.dump(cache, cache_file, indent=2)


def is_unchanged(cache, source_file):
    entry = cache.get(source_file, {})
    if entry.get("date") == os.path.getmtime(source_file):
        return True
    with open(source_file, "rb") as f:
        return entry.get("sha256") == hashlib.sha256(f.read()).hexdigest()


def remember(cache, source_file):
    with open(source_file, "rb") as f:
        cache[source_file] = {
            "sha256": hashlib.sha256(f.read()).hexdigest(),
            "date": os.path.getmtime(source_file),
        }
    save_cache(cache)


def export_pdf():
    decks = find_decks()
    if not decks:
        print("No projects found in the configured project directories.")
        return 1

    cache = load_cache()
    failed = False
    for project, source_file in decks:
        if is_unchanged(cache, source_file):
            print(f"Skipping '{source_file}' as it has not changed since the last export.")
            continue

        output_dir = os.path.join(os.path.dirname(source_file), "outputs")
        os.makedirs(output_dir, exist_ok=True)
        output_file = os.path.join(output_dir, f"{project}.pdf")

        command = pdf_command(source_file, output_file)
        if command is None:
            print(
                f"Export failed for project '{project}': Chrome が見つかりません。"
                "CHROME_PATH に Chrome か Chromium の実行ファイルを指定してください。"
            )
            failed = True
            continue

        print(f"Exporting '{source_file}' to '{output_file}'...")
        result = subprocess.run(command, capture_output=True, text=True)
        if result.returncode == 0 and os.path.exists(output_file):
            # 書き出せたときだけ記録する。失敗したデッキは次回もう一度試す。
            remember(cache, source_file)
            print(f"Export successful: {output_file}")
        else:
            print(f"Export failed for project '{project}'.")
            print(f"Error: {result.stderr}")
            failed = True

    return 1 if failed else 0


def display_help():
    print("Usage: python main.py [command]")
    print("Available commands:")
    for cmd, info in ARGUMENTS.items():
        print(f"  {cmd}: {info['description']}")
    return 0


if __name__ == "__main__":
    if len(sys.argv) < 2:
        print("Usage: python main.py [{}]".format("|".join(ARGUMENTS.keys())))
        sys.exit(1)

    command = sys.argv[1].lower()
    result = 1
    if command in ARGUMENTS.keys():
        function_name = ARGUMENTS[command]["function"]
        result = globals()[function_name]()

    else:
        print(f"Unknown command: {command}")
        print("Available commands:")
        for cmd, info in ARGUMENTS.items():
            print(f"  {cmd}: {info['description']}")

    exit(result)

    sys.exit(result)
