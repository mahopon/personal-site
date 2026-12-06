from jinja2 import Environment, PackageLoader, select_autoescape

env = Environment(loader=PackageLoader("md2html"), autoescape=select_autoescape())
template = env.get_template("tsx.j2")


def render(**kwargs) -> str:
    body = kwargs.get("body", "")
    if not body:
        raise ValueError("No body")
    return template.render(body=body)
