from argparse import ArgumentParser
from pathlib import Path

import markdown

from md2html.template import render


class TargetPaths:
    def __init__(self, source: str, output: str):
        self.source = Path(source).resolve()
        self.output = Path(output).resolve()

    def walk_convert(self) -> dict[Path, str]:
        res = {}
        self.output.mkdir(parents=True, exist_ok=True)
        for path in self.source.rglob("*.md"):
            content = path.read_text(encoding="utf-8")

            extensions = [
                "nl2br",
                "fenced_code",
                "tables",
            ]

            relative_path = path.relative_to(self.source)
            res[relative_path] = markdown.markdown(content, extensions=extensions)
            # output_path = self.output / relative_path.with_suffix(".html")

            # output_path.parent.mkdir(parents=True, exist_ok=True)
            # output_path.write_text(html, encoding="utf-8")
        return res

    def write(self, relative_path: Path, content: str) -> None:
        new_path = self.output / relative_path.with_suffix(".tsx")
        new_path.parent.mkdir(parents=True, exist_ok=True)
        new_path.write_text(content, encoding="utf-8")


def parser() -> ArgumentParser:
    parser = ArgumentParser(
        prog="MD2HTML",
        description="Converts markdown into html",
    )

    parser.add_argument("-p", "--path", type=str, required=True)
    parser.add_argument("-o", "--output", type=str, required=True)

    return parser


def main() -> None:
    argparser = parser()
    args = argparser.parse_args()
    path = args.path
    output = args.output

    paths = TargetPaths(path, output)
    converted = paths.walk_convert()
    for k, v in converted.items():
        paths.write(k, render(body=v))


if __name__ == "__main__":
    main()
