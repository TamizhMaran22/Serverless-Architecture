import json
import os
import sys

import boto3

table_name = sys.argv[1]
path = sys.argv[2] if len(sys.argv) > 2 else os.path.join(os.path.dirname(__file__), "questions.json")
table = boto3.resource("dynamodb").Table(table_name)

with open(path) as f:
    questions = json.load(f)

with table.batch_writer() as bw:
    for q in questions:
        bw.put_item(Item={"PK": f"Q#{q['topic']}", "SK": q["id"], "text": q["text"],
                          "options": q["options"], "answer": q["answer"],
                          "explanation": q["explanation"]})
print(f"seeded {len(questions)} questions into {table_name}")
