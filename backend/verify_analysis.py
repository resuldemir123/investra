import requests
import json

url = 'http://localhost:8000/api/analyze/'
payload = {
    "summary": "Uber for dog walking. High growth potential but competitive market."
}
headers = {'Content-Type': 'application/json'}

try:
    response = requests.post(url, json=payload, headers=headers)
    if response.status_code == 200:
        data = response.json()
        print("Analysis Successful!")
        print("Keys present:", data.keys())
        if 'swot' in data:
            print("SWOT Keys:", data['swot'].keys())
            print("Strengths:", data['swot'].get('strengths', []))
            print("Risks (Weaknesses/Threats):", data['swot'].get('weaknesses', []) + data['swot'].get('threats', []))
        if 'strategicAdvice' in data:
            print("Advice:", data['strategicAdvice'])
    else:
        print(f"Error: {response.status_code} - {response.text}")
except Exception as e:
    print(f"Request failed: {e}")
