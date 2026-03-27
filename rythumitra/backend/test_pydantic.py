from pydantic import BaseModel
print("Pydantic BaseModel import successful")

class TestModel(BaseModel):
    name: str

print("TestModel definition successful")
m = TestModel(name="test")
print(f"TestModel instantiation successful: {m}")
