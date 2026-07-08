from google import genai
from PIL import Image

client = genai.Client()

def analyze_image(path):

    image = Image.open(path)

    response = client.models.generate_content(

        model="gemini-2.5-flash",

        contents=[
            image,
            """
            Identify:

            Category

            Urgency

            Priority Score

            Recommendation

            """
        ]

    )

    return response.text