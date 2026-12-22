import markdown
from weasyprint import HTML

with open('/Users/rianpatel/gies-pathfinder/PURPOSE_PROJECT_REPORT.md', 'r') as f:
    md_content = f.read()

html = markdown.markdown(md_content, extensions=['tables', 'fenced_code', 'toc'])

full_html = f'''
<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Purpose Project Report: Gies Pathfinder</title>
    <style>
        body {{ font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.6; max-width: 800px; margin: 0 auto; padding: 40px 20px; color: #333; }}
        h1 {{ color: #1a1a1a; border-bottom: 2px solid #e0e0e0; padding-bottom: 10px; }}
        h2 {{ color: #2c3e50; margin-top: 30px; border-bottom: 1px solid #e0e0e0; padding-bottom: 5px; }}
        h3 {{ color: #34495e; }}
        hr {{ border: none; border-top: 1px solid #e0e0e0; margin: 30px 0; }}
        ul {{ padding-left: 20px; }}
        li {{ margin-bottom: 8px; }}
        code {{ background: #f4f4f4; padding: 2px 6px; border-radius: 4px; font-family: 'Monaco', 'Consolas', monospace; }}
        pre {{ background: #f8f8f8; padding: 15px; border-radius: 8px; overflow-x: auto; }}
        pre code {{ background: none; padding: 0; }}
        strong {{ font-weight: 600; }}
        a {{ color: #2980b9; text-decoration: none; }}
        a:hover {{ text-decoration: underline; }}
        .footer {{ margin-top: 40px; padding-top: 20px; border-top: 1px solid #e0e0e0; font-size: 0.9em; color: #666; }}
    </style>
</head>
<body>
{html}
</body>
</html>
'''

HTML(string=full_html).write_pdf('/Users/rianpatel/gies-pathfinder/PURPOSE_PROJECT_REPORT.pdf')
print('PDF created successfully')