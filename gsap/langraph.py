# # Type Annotations
# # def add(x:int)->int:
# #     return x*x
# # # print(add(3))
# # from typing import TypedDict
# # class Movie(TypedDict):
# #     name:str
# #     id:int
# # obj=Movie(name="RRR",id=1)
# # print(obj["name"],obj["id"])
# from typing import Dict,TypedDict
# from langgraph.graph import StateGraph
# class AgentState(TypedDict): #our state schema
#     message: str
# def greeting_node(state: AgentState)->AgentState:
#     """simpe node that adds a greeting message to this state"""
#     state["message"]="Hey"+state["message"]+"how is your day going"
#     return state
# graph=StateGraph(AgentState)
# graph.add_node("greeter",greeting_node)
# graph.set_entry_point("greeter")
# graph.set_finish_point("greeter")
# app=graph.compile()
# from IPython.display import Image, display
# display(Image(app.get_graph().draw_mermaid_png()))


GOOGLE_API_KEY="AIzaSyBDWGucC33XodL8G_dT4stwAb4bBznQ_64"
model="gemini-2.5-flash"
from typing import TypedDict, List,Union
from langchain_core.messages import HumanMessage, AIMessage
from langchain_google_genai import ChatGoogleGenerativeAI
from langgraph.graph import StateGraph, START, END

# Initialize LLM with the key
llm = ChatGoogleGenerativeAI(model=model, google_api_key=GOOGLE_API_KEY)
class AgentState(TypedDict):
    messages: List[Union[HumanMessage,AIMessage]]

def process(state: AgentState)->AgentState:
    """This node will solve the request of user"""
    response=llm.invoke(state["messages"])
    state["messages"].append(AIMessage(content=response.content))
    print(f'\nAI: {response.content}')
    print(f'{state["messages"]}')
    return state
graph=StateGraph(AgentState)
graph.add_node("process",process)
graph.add_edge(START,"process")
graph.add_edge("process",END)
app=graph.compile()
user_input=input("Enter: \n")
conversation_history=[]
while user_input.upper()!="EXIT":
    conversation_history.append(HumanMessage(content=user_input))
    result=app.invoke({"messages":conversation_history})
    # print(result["messages"])
    conversation_history=result["messages"]
    user_input=input("Enter: \n")





# Test the model
# response = llm.invoke("Writ a poem")
# print(response)




# class AgentState(TypedDict):
#     messages: List[HumanMessage]
# def process(state: AgentState)->AgentState:
#     response=llm.invoke(state["messages"])
#     print(f'\nAI: {response.content}')
#     return state
# graph=StateGraph(AgentState)
# graph.add_node("process",process)
# graph.add_edge(START,"process")
# graph.add_edge("process",END)
# ap=graph.compile()
# user_input=input("Enter\n")
# while user_input!="exit":
#     ap.invoke({"messages":[HumanMessage(content=user_input)]})
#     user_input=input("Enter\n")
# # print(result["messages"])
