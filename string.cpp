#include <bits/stdc++.h>
using namespace std;
class Solution{
    /*public:
    vector<int> LPS(string &s){
        int n=s.length();
        vector<int>lps(n);
        lps[0]=0;
        int i=1;
        int len=0;
        while(i<n){
            if(s[i]==s[len]){
                len++;
                lps[i]=len;
                i++;
            }
            else{
                if(len!=0){
                    len=lps[len-1];
                }
                else{
                    lps[i]=0;
                    i++;
                }
            }
        }
        return lps;
    }
    public:
    bool areRotations(string &s1,string &s2){
        if(s1==s2){
            return true;
        }
        s1+=s1;
        vector<int>lps=
        int n=s1.length();
        for(int i=1)

    }*/
    /*public:
    int maxPeople(vector<int>&arr){
        stack<int>st;
        int n=arr.size();
        vector<int>pre_greater(n,1);
        vector<int>post_greater(n,1);
        st.push(0);
        for(int i=1;i<n;i++){
            while(st.size()!=0 && arr[st.top()]<arr[i]){
                st.pop();
            }
            if(st.size()!=0){
                pre_greater[i]=i-st.top();
            }
            else{
                pre_greater[i]=i+1;
            }
            st.push(i);
        }
        while(st.size()!=0){st.pop();}
        st.push(n-1);
        for(int i=n-2;i>=0;i--){
            while(st.size()!=0 && arr[st.top()]<arr[i]){
                st.pop();
            }
            if(st.size()!=0){
                post_greater[i]=st.top()-i;
            }
            else{
                post_greater[i]=n-i;
            }
            st.push(i);
        }
        int ans=1;
        for(int i=0;i<n;i++){
            int local_max=pre_greater[i]+post_greater[i];
            ans=max(ans,local_max-1);
        }
        return ans;
    }*/
    public:
    void sortStack(stack<int> &s){
        if(s.empty()){
            return;
        }
        int a=s.top();
        s.pop();
        sortStack(s);
        stack<int>temp;
        while(!s.empty() && s.top()>a){
            temp.push(s.top());
            s.pop();
        }
        s.push(a);
        while(!temp.empty()){
            s.push(temp.top());
            temp.pop();
        }
    }
};
int main(){
    Solution s;
    stack<int>st;
    st.push(3);
    st.push(2);
    st.push(1);
    s.sortStack(st);
    while(!st.empty()){
        cout<<st.top();
        st.pop();
    }
}