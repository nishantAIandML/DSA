#include <bits/stdc++.h>
using namespace std;
class Solution{
    public:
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
                    lps[i]=0;;
                    i++;
                }
            }
        }
        return lps;
    }
};
int main(){
    cout<<"apple";
}